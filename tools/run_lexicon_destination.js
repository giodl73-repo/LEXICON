"use strict";
// Compare a new publication with its sealed predecessor. The book has no access to this program.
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
const target=path.join(root,"target/wave5");
const output=packet ? path.join(root,"evidence/queries") : target;
const folder=name=>path.join(root,"fixtures/lexicon-"+name);
const fixtures=folder("destination");
const read=f=>fs.readFileSync(f,"utf8").replace(/\r\n/g,"\n");
const json=f=>JSON.parse(read(f));
const sha=s=>crypto.createHash("sha256").update(s).digest("hex");
const conditions=["previous","ranking","material","combined","bm25"];
const familiar=["original","fresh","third"];
const pinFile=path.join(fixtures,"edition-lock.json");
const seal=fs.existsSync(pinFile)?json(pinFile):null;
const sets={
  original:[folder("questions-100"),"questions.json"],
  fresh:[folder("reach"),"fresh-questions.json"],
  third:[folder("reader"),"third-questions.json"],
  fourth:[fixtures,"fourth-questions.json"]
};
function storeFile(name,data) {
  const body=JSON.stringify(data,null,2)+"\n";
  const file=path.join(output,name);
  if(expect || fs.existsSync(file))assert.equal(sha(read(file)),sha(body),name+" differs");
  else fs.writeFileSync(file,body,{flag:"wx"});
  return sha(body);
}
function site(now) {
  const id=now?"sim-82":"sim-81";
  const dir=packet?path.join(root,now?"lexicon":"previous"):
    path.join(root,"target",now?"proof-set-sim-82":"lexicon-reader/frozen");
  const pin=now?seal?.combined:json(path.join(folder("reader"),"edition-lock.json")).combined;
  if(pin) for(const [name,digest] of Object.entries(pin.files)){
    assert.equal(sha(fs.readFileSync(path.join(dir,name))),digest,id+"/"+name);
  }
  const manifest=json(path.join(dir,"manifest.json"));
  assert.equal(manifest.edition,id);
  assert.equal(manifest.workspace_dirty_at_render,false,id);
  assert.equal(manifest.site_checks.missing_local_targets,0);
  if(pin){
    assert.equal(manifest.source_commit,pin.commit);
    assert.equal(manifest.output.site_identity,pin.identity);
  }
  const data=json(path.join(dir,"search-index.json"));
  const frame={window:{}};
  for(const p of ["assets/site-data.js","assets/search.js"])
    vm.runInNewContext(read(path.join(dir,p)),frame,{filename:p});
  const api=frame.window.LexiconSearchFamilies;
  assert.equal(sha(JSON.stringify(frame.window.LEXICON_SEARCH_INDEX)),sha(JSON.stringify(data)),id);
  assert.equal(data.length,pin?.records || 1788);
  const links=new Map(data.map(r=>[r.familyKey,r.familyHref]));
  assert.equal(links.size,pin?.groups || 1688);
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
  for(const [key,expected] of [["canonical-entry",1000],["reader-record",400],["case",1000]]){
    const group=items.filter(it=>it[0]===key);
    assert.equal(group.length,expected);
    result[key]={n:expected,first:group.filter(it=>it[2]===1).length,
      top5:group.filter(it=>it[2]>0 && it[2]<=5).length,exceptions:group.filter(it=>it[2]!==1)};
    assert.equal(result[key].first,expected,key);
  }
  return result;
}

function compare(previous,combined) {
  const old=previous.data, expanded=combined.data;
  assert.equal(expanded.length-old.length,357);
  const now=new Map(expanded.map(r=>[r.path,r]));
  for(const row of old){
    const current=now.get(row.path);
    // The Atlas contents page must list the newly commissioned chapters.
    if(row.path==="guides/atlas/INDEX.md"){
      assert.deepEqual({...current,summary:row.summary,text:row.text},row);
      assert.match(current.summary,/250 recipes/);
    }else assert.deepEqual(current,row,"Shared record changed "+row.path);
  }
  const baseline=bm25(expanded);
  const group=(api,rows)=>Array.from(api.groupRecords(rows.slice(0,20)),g=>g.key);
  const go=(api,data)=>q=>group(api,api.searchRecords(data,q,"",""));
  const engines=[go(previous.api,old),go(combined.api,old),go(previous.api,expanded),
    go(combined.api,expanded),q=>group(combined.api,baseline(q))];
  return (q,i)=>{
    const routes={};
    engines.forEach((engine,n)=>{routes[conditions[n]]=[engine(q.question),engine(q.retry)];});
    return {n:i+1,routes};
  };
}


function setQuestions(set){
  assert(Object.hasOwn(sets,set));
  const pathTo=path.join(...sets[set]);
  if(set==="fourth"){
    assert(seal && fs.existsSync(path.join(fixtures,"fourth-lock.json")),"Both locks must precede retrieval");
    const lock=json(path.join(fixtures,"fourth-lock.json"));
    assert.equal(sha(read(pinFile)),lock.edition_lock_sha256);
    assert.equal(sha(read(pathTo)),lock.questions_sha256);
  }else if(seal)assert.equal(sha(read(pathTo)),seal.questions[set]);
  const qs=json(pathTo);
  assert.equal(qs.length,100);
  qs.forEach((q,i)=>assert.equal(q.n,i+1));
  return qs;
}

async function checkBrowser(previous,combined,questions,rows,set) {
  const {chromium}=require("../browser/inspector/node_modules/playwright");
  const browser=await chromium.launch({headless:true});
  const result={set,network:[],errors:[],previous:0,combined:0,deep_links:0};
  try {
    for(const [id,{dir,links,data}] of [["previous",previous],["combined",combined]]) {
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
      console.log(set,id,"200 typed searches match");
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
  const mode=value("--set",seal?"all":"known");
  const rounds=mode==="known"?familiar:mode==="all"?[...familiar,"fourth"]:[mode];
  assert(seal || !packet && rounds.every(s=>familiar.includes(s)));
  const previous=site(false),combined=site(true);
  if(!arg("--browser-only")){
    const catalog=checkCatalog(combined);
    console.log("Checked every title and case",catalog);
    storeFile("catalog.json",catalog);
  }
  const run=compare(previous,combined);
  for(const set of rounds){
    const qs=setQuestions(set),name=set+"-routes.json";
    const rows=arg("--browser-only")?json(path.join(output,name)):qs.map(run);
    if(familiar.includes(set)){
      // Reproduce the *original* sim-81 lists, including weak or empty results.
      const old=path.join(root,packet?"evidence/prior":"target/lexicon-reader",name);
      const prior=json(old);
      assert.equal(prior.length,100);
      for(const [i,row] of rows.entries())assert.deepEqual(row.routes.previous,prior[i].routes.combined);
    }
    console.log(set,"1,000 result lists",storeFile(name,rows));
    if(arg("--browser") || arg("--browser-only")){
      const result=await checkBrowser(previous,combined,qs,rows,set);
      console.log(result);
      storeFile(set+"-browser.json",result);
    }
  }
}
if(require.main===module)main().catch(error=>{console.error(error);process.exitCode=1;});
module.exports={site,compare,conditions,checkCatalog};
