"use strict";
// Compare a new publication with both sealed predecessors. The book has no access to this program.
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const {pathToFileURL} = require("node:url");
const {bm25} = require("./run_lexicon_questions_100.js");
const root = path.resolve(__dirname,"..");
const arg = flag=>process.argv.includes(flag);
const value = (flag,fallback)=>arg(flag)?process.argv[process.argv.indexOf(flag)+1]:fallback;
const packet = arg("--packet");
const expect = arg("--check") || packet;
const pilot=value("--draft","");
const target=path.join(root,"target/lexicon-reader");
const output = pilot ? path.join(target,"practice") : packet ? path.join(root,"reader-data") : target;
const latest=path.join(root,"fixtures/lexicon-reader");
const prior=require("./run_lexicon_reach.js");
const fixtures = path.join(root,"fixtures/lexicon-reach");
const original = path.join(root,"fixtures/lexicon-questions-100");
const read=f=>fs.readFileSync(f,"utf8").replace(/\r\n/g,"\n");
const json=f=>JSON.parse(read(f));
const sha=s=>crypto.createHash("sha256").update(s).digest("hex");
const conditions=["base","previous","ranking","readings","combined","bm25"];
const pathFor=set=>set==="original"?path.join(original,"questions.json"):
  set==="fresh"?path.join(fixtures,"fresh-questions.json"):path.join(latest,"third-questions.json");

function storeFile(name,data,check=expect) {
  const body=JSON.stringify(data,null,2)+"\n";
  const file=path.join(output,name);
  if (pilot) fs.writeFileSync(file,body);
  else if (check || fs.existsSync(file)) assert.equal(sha(body),sha(read(file)),name+" differs");
  else fs.writeFileSync(file,body,{flag:"wx"});
  return sha(body);
}

function candidate(){
  const dir=pilot ? path.resolve(pilot) : packet ? path.join(root,"lexicon") : path.join(target,"frozen");
  const pin=pilot?null:json(path.join(latest,"edition-lock.json")).combined;
  const id='sim-81';
  if(!pilot) for (const [name,digest] of Object.entries(pin.files)) {
    assert.equal(sha(fs.readFileSync(path.join(dir,name))),digest,id+"/"+name);
  }
  const manifest=json(path.join(dir,"manifest.json"));
  if(!pilot){
    assert.equal(manifest.workspace_dirty_at_render,false,id);
    assert.equal(manifest.source_commit,pin.commit);
    assert.equal(pin.identity,manifest.output.site_identity);
  }
  const data=json(path.join(dir,"search-index.json"));
  const frame={window:{}};
  for(const p of ["assets/site-data.js","assets/search.js"])
    vm.runInNewContext(read(path.join(dir,p)),frame,{filename:p});
  const api=frame.window.LexiconSearchFamilies;
  assert.equal(sha(JSON.stringify(frame.window.LEXICON_SEARCH_INDEX)),sha(JSON.stringify(data)),id);
  assert.equal(data.length,pin?.records || 1431);
  const links=new Map(data.map(r=>[r.familyKey,r.familyHref]));
  assert.equal(links.size,pin?.groups || 1331);
  for(const [p,href] of links) assert(fs.existsSync(path.join(dir,href)),p);
  return {dir,data,api,links};
}

function checkCatalog(book) {
  function rank(q,key){
    const matches=book.api.searchRecords(book.data,q,"","");
    return Array.from(book.api.groupRecords(matches.slice(0,20)),g=>g.key).indexOf(key)+1;
  }
  const items=[];
  for(const r of book.data) {
    if (r.recordClass==="canonical-entry" || r.path.includes("/reader/"))
      items.push([r.recordClass,r.path,rank(r.title,r.path)]);
    if(r.caseIds){
      assert.equal(r.caseIds.length,r.headings.length);
      r.headings.forEach((q,i)=>items.push(["case",r.caseIds[i],rank(q,r.path)]));
    }
  }
  const result={};
  for(const [key,expected] of [["canonical-entry",800],["reader-record",308],["case",750]]){
    const group=items.filter(it=>it[0]===key);
    assert.equal(group.length,expected);
    result[key]={n:expected,first:group.filter(it=>it[2]===1).length,
      top5:group.filter(it=>it[2]>0 && it[2]<=5).length,exceptions:group.filter(it=>it[2]!==1)};
    assert.equal(result[key].first,expected,key);
  }
  return result;
}

function compare(base,previous,combined) {
  const old=previous.data, expanded=combined.data;
  assert.equal(expanded.length-old.length,128);
  const now=new Map(expanded.map(r=>[r.path,r]));
  for(const row of old)assert.deepEqual(now.get(row.path),row,"Shared record changed "+row.path);
  const baseline=bm25(expanded);
  const group=(api,rows)=>Array.from(api.groupRecords(rows.slice(0,20)),g=>g.key);
  const go=(api,data)=>q=>group(api,api.searchRecords(data,q,"",""));
  const engines=[go(base.api,base.data),go(previous.api,old),go(combined.api,old),go(previous.api,expanded),
    go(combined.api,expanded),q=>group(combined.api,baseline(q))];
  return (q,i)=>{
    const routes={};
    engines.forEach((engine,n)=>{routes[conditions[n]]=[engine(q.question),engine(q.retry)];});
    return {n:i+1,routes};
  };
}

function setQuestions(set){
  assert(["original","fresh","third"].includes(set));
  assert(!pilot || set!=="third","Fresh tasks cannot be tried against a draft.");
  const pin=set==="third" ? json(path.join(latest,"third-lock.json")) :
    json(path.join(fixtures,set==="original"?"edition-lock.json":"fresh-lock.json"));
  const file=pathFor(set);
  assert.equal(sha(read(file)),pin.questions_sha256);
  const qs=json(file);
  assert.equal(qs.length,100);
  qs.forEach((q,i)=>assert.equal(q.n,i+1));
  return qs;
}

async function checkBrowser(before,previous,combined,questions,rows,set) {
  const {chromium}=require("../browser/inspector/node_modules/playwright");
  const browser=await chromium.launch({headless:true});
  const result={set,network:[],errors:[],base:0,previous:0,combined:0,deep_links:0};
  try {
    for(const [id,{dir,links,data}] of [["base",before],["previous",previous],["combined",combined]]) {
      const url=pathToFileURL(path.join(dir,"index.html")).href;
      const page=await browser.newPage({viewport:{width:1310,height:890}});
      page.setDefaultTimeout(30000);
      page.on("pageerror",e=>result.errors.push(e.message));
      page.on("console",m=>{if(m.type()==="error") result.errors.push(m.text());});
      await page.route(/^https?:/,r=>{result.network.push(r.request().url());return r.abort();});
      const inspect=async (q,list)=>{
        const check=await page.evaluate(()=>({
          value:document.querySelector("#proof-search-query").value,
          status:document.querySelector("#proof-search-status").textContent,
          count:window.LEXICON_SEARCH_INDEX.length,
          query:new URL(location.href).searchParams.get("q"),
          view:document.querySelector("#proof-search-view").value,
          rows:[...document.querySelectorAll(".proof-search__family")].map(li=>[
            li.dataset.familyKey,li.querySelector(".proof-search__family-heading>a").getAttribute("href")])
        }));
        assert.equal(check.count,data.length);
        assert.equal(check.value,q);
        assert.equal(check.query,q.trim());
        assert.equal(check.view,"families");
        assert(check.status);
        assert.deepEqual(check.rows,list.map(key=>[key,links.get(key)]),q+" "+id);
      };
      await page.goto(url);
      const input=page.locator("#proof-search-query");
      for(const [i,task] of questions.entries()){
        for(const [j,q] of [task.question,task.retry].entries()){
          const expected=rows[i].routes[id][j];
          await input.fill(q);
          await inspect(q,expected);
          result[id]++;
        }
      }
      console.log(set,id,"all typed questions and title-word retries match");
      if(id==="combined"){
        for (const [i,task] of questions.entries()){
          for(const [j,q] of [task.question,task.retry].entries()){
            await page.goto(url+"?q="+encodeURIComponent(q)+"#search");
            await inspect(q,rows[i].routes[id][j]);
            result.deep_links++;
          }
        }
      }
      await page.close();
    }
    assert.deepEqual(result.network,[]);
    assert.deepEqual(result.errors,[]);
    return result;
  } finally {await browser.close();}
}

async function main(){
  const mode=value("--set",pilot?"known":"all");
  const rounds=mode==="known"?["original","fresh"]:mode==="all"?["original","fresh","third"]:[mode];
  assert(!pilot || !packet && !expect && !rounds.includes("third"));
  if (pilot) fs.mkdirSync(output,{recursive:true});
  const base=prior.site("previous"),previous=prior.site("combined"),combined=candidate();
  if (!arg("--browser-only")){
    const catalog=checkCatalog(combined);
    console.log("Checked every title and case",catalog);
    storeFile("catalog.json",catalog);
  }
  const run=compare(base,previous,combined);
  for(const set of rounds){
    const qs=setQuestions(set);
    const name=set+"-routes.json";
    const rows=arg("--browser-only")?json(path.join(output,name)):qs.map(run);
    if(set!=="third"){
      const old=json(path.join(root,packet?"data":"target/lexicon-reach",name));
      assert.equal(old.length,rows.length);
      for(const [i,row] of rows.entries()){
        assert.deepEqual(row.routes.base,old[i].routes.previous);
        assert.deepEqual(row.routes.previous,old[i].routes.combined);
      }
    }
    console.log(set,"1,200 complete result lists",storeFile(name,rows));
    if(arg("--browser")||arg("--browser-only")){
      const result=await checkBrowser(base,previous,combined,qs,rows,set);
      console.log(result);
      storeFile(set+"-browser.json",result);
    }
  }
}
if(require.main===module)main().catch(error=>{console.error(error);process.exitCode=1;});
module.exports={candidate,compare,conditions,checkCatalog};
