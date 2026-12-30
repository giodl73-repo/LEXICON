"use strict";
// Exercise the exported Reader review as a real local file, independent of web services.
const assert=require("node:assert/strict");
const fs=require("node:fs");
const {chromium}=require("../browser/inspector/node_modules/playwright");
const path=require("node:path");
const {pathToFileURL,fileURLToPath}=require("node:url");
const base=path.resolve(process.argv[2]||"target/lexicon-reader/packet");
const file=p=>path.join(base,p);
const home=pathToFileURL(file("START-HERE.html")).href;
const preview=process.argv.includes("--preview");

async function main(){
  const browser=await chromium.launch({headless:true});
  const errors=[],network=[];
  try{
    const context=await browser.newContext({viewport:{width:1320,height:910}});
    await context.route(/^https?:/,route=>{
      network.push(route.request().url());
      return route.abort();
    });
    context.on("page",page=>{
      page.on("pageerror",e=>errors.push(e.message));
      page.on("console",m=>{if(m.type()==="error")errors.push(m.text());});
    });
    const page=await context.newPage();
    const loc=s=>page.locator(s);
    const widths=[320,375,600,601,760,800,801,910,1024,1280,1520];
    page.setDefaultTimeout(10000);
    await page.goto(home);
    assert.equal(await loc("#matrix a").count(),100);
    for(const [g,n] of [["direct",7],["partial",14],["miss",79]])
      assert.equal(await loc("#matrix a."+g).count(),n);
    assert.equal(await loc("#list button").count(),100);
    assert.equal(await loc("#list button[aria-current=true]").getAttribute("data-n"),"53");
    const compare=()=>page.evaluate(()=>{
      const step=(id,v)=>{
        const p=document.getElementById(id);
        p.value=v;
        p.dispatchEvent(new Event("change",{bubbles:true}));
      };
      let checked=0,comparisons=0;
      const labels=["miss","partial","direct"];
      for(const [tag,stage] of Object.entries(window.LEXICON_REVIEW.rounds)){
        for(const [set,record] of Object.entries(stage.sets)){
          step("set",tag+"/"+set);
          for(const b of ["first","title","retry","both"]){
            document.querySelector("[name=budget][value="+b+"]").click();
            for(const [method,totals] of Object.entries(record.summary.totals)){
              document.querySelector('button[data-m="'+method+'"]').click();
              const counts={miss:0,partial:0,direct:0};
              for(const item of document.querySelectorAll("#list button")){
                const n=Number(item.dataset.n);
                const row=record.rows[n-1],runs=row.runs[method].map(seq=>seq.slice(0,5));
                const groups=b==="first"?runs[0].slice(0,1):b==="both"?runs.flat():runs[Number(b==="retry")];
                const credits=row.passages.filter(p=>groups.includes(p.page));
                const grade=labels[Math.max(0,...credits.map(p=>labels.indexOf(p.grade)))];
                if(!item.querySelector(".dot."+grade))throw Error("Different grade "+tag+" "+set+" "+n);
                counts[grade]++;
                checked++;
              }
              for(const k of labels)if(counts[k]!==totals[b][k])throw Error("Total differs "+k);
              if(document.querySelectorAll("#detail .route").length!==(b==="both"?2:1))
                throw Error("Displayed budget differs");
              const pos=Number(document.querySelector("#list [aria-current=true]").dataset.n);
              const q=window.LEXICON_REVIEW.tasks[set][pos-1];
              if(document.querySelector("article h3").textContent!==q.question)throw Error("Lost question");
              const links=[...document.querySelectorAll(".route li a")].map(a=>a.getAttribute("href"));
              const attempts=record.rows[pos-1].runs[method].map(seq=>seq.slice(0,5));
              const want=b==="both"?attempts.flat():b==="first"?attempts[0].slice(0,1):attempts[Number(b==="retry")];
              if(links.length!==want.length || links.some((l,i)=>l!==stage.methods[method][1]+"/"+window.LEXICON_REVIEW.pages[want[i]].href))
                throw Error("Wrong page order "+tag+" "+set+" "+method);
              comparisons++;
            }
          }
        }
      }
      return {checked,comparisons};
    });
    const perf=await compare();
    assert.deepEqual(perf,{checked:11200,comparisons:112});
    await page.goto(home);
    // Include long titles, a detailed answer, dark mode, all responsive breakpoints and credit links.
    for(const width of widths){
      await page.setViewportSize({width,height:890});
      await page.emulateMedia({colorScheme:width%2?"dark":"light"});
      if(process.argv.includes("--all-widths")){
        const repeat=await compare();
        assert.deepEqual(repeat,perf);
        await page.goto(home);
      }
      const bad=await page.evaluate(()=>{
        const issues=[];
        if(document.documentElement.scrollWidth>innerWidth)issues.push("document");
        for(const x of document.querySelectorAll(".table-row,article,.settings,nav,input[type=search],#list,.map,.work-grid,.filter"))
          if(x.scrollWidth>x.clientWidth+2)issues.push(x.className||x.tagName);
        return issues;
      });
      assert.deepEqual(bad,[],width+"px "+bad.join(", "));
    }
    await loc("#matrix a").first().focus();
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("Enter");
    assert.equal(await loc("#list button[aria-current=true]").getAttribute("data-n"),"12");
    await loc("#matrix [data-q='53']").click();
    assert.equal(await loc("article .pager .badge").first().innerText(),"Direct");
    await loc("#grade").selectOption("partial");
    assert.equal(await loc("#list button").count(),14);
    await loc("#find").fill("no-matching-fake-title-452");
    assert.equal(await loc("#list button").count(),0);
    await loc("#reset").click();
    await loc("#area").selectOption({index:1});
    assert.equal(await loc("#list button").count(),10);
    await loc("#work [data-work='improve retrieval']").click();
    assert.deepEqual(await loc("#list button").evaluateAll(nodes=>nodes.map(n=>+n.dataset.n)),[32,48,82]);
    assert.equal(await loc("article .pager .badge").first().innerText(),"Miss");
    assert(await loc("article details").isVisible());
    assert(await loc("article details").innerText().then(s=>s.includes("title #11 · short query #6")));
    assert(await loc("article details").innerText().then(s=>s.includes("free-rider-problem")));
    await loc("#next").click();
    await loc("#next").click();
    assert.equal(await loc("#list [aria-current=true]").getAttribute("data-n"),"82");
    await loc("#prev").click();
    await loc("#reset").click();
    await loc("#find").fill("85");
    assert.equal(await loc("article .pager .badge").first().innerText(),"Miss");
    await loc("#budget label").nth(3).click();
    assert.equal(await loc("article .pager .badge").first().innerText(),"Partial");
    const param=await loc("article>.pager:last-child a").getAttribute("href");
    await page.goto(new URL(param,home).href);
    assert.equal(await loc("#list [aria-current=true]").getAttribute("data-n"),"85");
    assert.equal(await loc(".route").count(),2);
    if(!preview){
      const links=await page.evaluate(()=>[...document.querySelectorAll("a[href]")].map(a=>a.href));
      for(const link of links.filter(l=>l.startsWith("file:")))assert(fs.existsSync(fileURLToPath(link)),link);
      const paths=await page.evaluate(()=>window.LEXICON_REVIEW.pages.flatMap(p=>p.sites.map(s=>s+"/"+p.href)));
      assert.equal(paths.length,3557);
      for(const href of paths)assert(fs.existsSync(file(href)),href);
      const popup=async selector=>{
        const open=context.waitForEvent("page");
        await loc(selector).first().click();
        const tab=await open;
        await tab.waitForLoadState("load");
        return tab;
      };
      const search=await popup(".route a");
      assert.equal(await search.locator("#proof-search-query").inputValue(),await loc("#detail h3").innerText());
      const href=await search.locator(".proof-search__family-heading>a").first().getAttribute("href");
      assert.equal("lexicon/"+href,await loc(".route li a").first().getAttribute("href"));
      await search.close();
      const article=await popup(".evidence a");
      assert((await article.locator("main").innerText()).includes("Characterization"));
      await article.close();
      await page.goto(pathToFileURL(file("CREDITS.html")).href);
      assert.equal(await loc("li").count(),300);
      assert.equal(await loc("li a").count(),900);
      await page.setViewportSize({width:320,height:810});
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    }
    assert.deepEqual(network,[]);
    assert.deepEqual(errors,[]);
    console.log(JSON.stringify({...perf,widths,repeated:process.argv.includes("--all-widths"),preview,errors,network}));
  }finally{await browser.close();}
}
main().catch(error=>{console.error(error);process.exitCode=1;});
