"use strict";
// Exercise the actual file:// packet, including search hand-offs and score visibility.
const fs = require("node:fs");
const path = require("node:path");
const {pathToFileURL} = require("node:url");
const assert = require("node:assert/strict");
const {chromium} = require("../browser/inspector/node_modules/playwright");
const root = path.resolve(__dirname,"..");
const target = path.join(root,"target","wave5");
const folder = path.resolve(process.argv[2] || path.join(target,"view"));
const preview = !fs.existsSync(path.join(folder,"SHA256SUMS.txt"));
const read = name => JSON.parse(fs.readFileSync(path.join(folder,name),"utf8"));
const origin = name => pathToFileURL(path.join(folder,name)).href;
const scores = preview ? JSON.parse(fs.readFileSync(path.join(root,
  "fixtures/lexicon-destination/scores.json"),"utf8")) : read("fixtures/lexicon-destination/scores.json");
const main = async () => {
  const browser = await chromium.launch({headless:true});
  const failures=[], network=[], checked=[];
  try {
    const page = await browser.newPage({viewport:{width:1430,height:1030}});
    page.setDefaultTimeout(12000);
    page.on("pageerror",err=>failures.push(err.message));
    page.on("console",msg=>{if (msg.type()==="error") failures.push(msg.text());});
    await page.route(/^https?:/,r=>{network.push(r.request().url());return r.abort();});
    const visit=async name=>{await page.goto(origin(name));};
    const screen=async title=>{
      const bounds=await page.evaluate(()=>[document.documentElement.scrollWidth,window.innerWidth]);
      assert(bounds[0]<=bounds[1]+1,title+": horizontal overflow "+bounds);
      checked.push(title);
      if (process.argv.includes("--screens")) {
        await page.screenshot({path:path.join(target,title+".png"),animations:"disabled"});
      }
    };
    await visit("START-HERE.html");
    await page.locator("#live").waitFor();
    assert.equal(await page.locator(".tours a").count(),13);
    await page.evaluate(()=>{
      for(let i=0;i<16;i++) {
        Array.from(document.querySelectorAll("#live input")).forEach((input,k)=>{input.checked=!!(i&(1<<k));});
        const roster=document.getElementById("live");
        roster.dispatchEvent(new Event("change"));
        const legal=[1,2,4,6,9,10,12].includes(i);
        const good=roster.querySelector("#verdict").textContent.includes("accepted");
        if (legal!==good || (roster.querySelector(".ruling").dataset.warn==="true")!==(i===6))throw Error("state "+i);
      }
    });
    await page.reload();
    await page.locator("#revision").check();
    assert.equal(await page.locator("#verdict").textContent(),"Sign-up blocked");
    await page.locator("#revision").uncheck();
    await screen("home-wide");
    await visit("QUESTIONS.html");
    await page.locator("#questions button").first().waitFor();
    const checks=await page.evaluate(expected=>{
      const $=id=>document.getElementById(id);
      const events=(id,value)=>{ $(id).value=value; $(id).dispatchEvent(new Event("change")); };
      const orders = ["fourth","third","fresh","original"];
      let states=0;
      for (const sample of orders) {
        events("sample",sample);
        for(const method of ["combined","material","ranking","bm25"]) {
          events("method",method);
          for(const budget of ["title","first","retry","both"]) {
            events("budget",budget);
            const counters=Array.from($("overall").children).map(row=>Array.from(row.querySelectorAll("b"),b=>Number(b.textContent)));
            for(const [i,m] of ["previous",method].entries()) {
              const stats=expected[sample].totals[m][budget];
              if(counters[i].join()!==[stats.direct,stats.partial,stats.miss].join())throw Error("summary "+m);
            }
            const labels=Array.from($("questions").querySelectorAll("button .outcome"),el=>el.textContent.toLowerCase());
            if (labels.length!==100||labels.some((v,i)=>v!==expected[sample].items[i].results[method][budget].grade))
              throw Error("wrong grade "+[sample,method,budget]);
            states++;
          }
        }
      }
      return states;
    },scores);
    assert.equal(checks,64);
    await page.goto(origin("QUESTIONS.html")+"?n=82");
    await page.locator("#detail").scrollIntoViewIfNeeded();
    await page.evaluate(()=>document.querySelector(".compare").scrollIntoView());
    assert.equal(await page.locator(".pair .outcome").last().innerText(),"Direct");
    assert.equal(await page.locator(".card details[open]").count(),1);
    await screen("questions-wide");
    await page.locator("#next").click();
    assert.equal(new URL(page.url()).searchParams.get("n"),"83");
    await page.locator("#back").click();
    assert.equal(new URL(page.url()).searchParams.get("n"),"82");
    await page.locator("#change").selectOption("down");
    assert.equal(await page.locator("#questions button").count(),1);
    assert.equal(new URL(page.url()).searchParams.get("n"),"97");
    await page.locator("#reset").click();
    for (const [key,size] of Object.entries({review:3,route:2,extend:26,document:41,commission:28})) {
      await page.locator("#work").selectOption(key);
      assert.equal(await page.locator("#questions button").count(),size);
      assert.equal(new URL(page.url()).searchParams.get("work"),key);
    }
    await page.goto(origin("QUESTIONS.html")+"?work=route&n=81#detail");
    assert.equal(await page.locator("#questions button").count(),2);
    assert.equal(await page.locator(".followup a[href$='implied-author.html']").count(),1);
    await page.locator("#budget").selectOption("both");
    assert.equal(await page.locator(".followup a[href$='implied-author.html']").count(),0);
    await page.locator("#sample").selectOption("third");
    assert.equal(await page.locator("#workFilter").isHidden(),true);
    assert.equal(await page.locator("#questions button").count(),100);
    await visit("QUESTIONS.html");
    await page.locator("#grade").selectOption("miss");
    assert.equal(await page.locator("#questions button").count(),77);
    await page.locator("#find").fill("zzzz-reallymissing");
    assert.equal(await page.locator("#questions button").count(),0);
    await page.locator("#reset").click();
    await page.locator("#community").selectOption("gis");
    assert.equal(await page.locator("#questions button").count(),5);
    await page.locator("button[data-n='100']").click();
    await page.locator(".followup a[href$='first-spatial-project.html']").waitFor();
    await page.reload();
    assert.equal(await page.locator("#community").inputValue(),"gis");
    assert.equal(await page.locator(".followup a[href$='first-spatial-project.html']").count(),1);
    if(!preview) {
      const expectQuery=async(query,expectedSize)=>{
        await page.waitForLoadState("load");
        assert.equal(new URL(page.url()).searchParams.get("q"),query);
        const search=await page.evaluate(()=>({
          label:document.querySelector("#proof-search-query")?.value,
          rows:document.querySelectorAll(".proof-search__family").length,
          status:document.querySelector("#proof-search-status")?.textContent,
          size:window.LEXICON_SEARCH_INDEX?.length
        }));
        assert.equal(search.size,expectedSize,JSON.stringify([page.url(),search,failures]));
        assert.equal(search.label,query);
        assert(search.rows>0 && search.status,query+" has no visible results");
      };
      const q=await page.locator("#answer h2").innerText();
      await page.locator(".card").last().locator(".attempt a").first().click();
      await expectQuery(q,1788);
      await page.goto(origin("QUESTIONS.html")+"?n=100");
      await page.locator(".card").first().locator(".attempt a").first().click();
      await expectQuery(q,1431);
      await visit("START-HERE.html");
      await page.locator("#book-query").fill("exactly one choice");
      await page.locator(".search button").click();
      await expectQuery("exactly one choice",1788);
      await visit("START-HERE.html");
      const examples=await page.locator(".example a").evaluateAll(all=>all.map(a=>[a.href,a.textContent]));
      assert.equal(examples.length,3);
      for(const [url,text] of examples) {
        await page.goto(url);
        await expectQuery(text,1788);
      }
      await visit("START-HERE.html");
      await page.locator(".plate .sources a").first().click();
      await page.waitForLoadState("load");
      assert.equal(new URL(page.url()).hash,"#desk-roster");
      await page.locator("#desk-roster").waitFor({state:"visible"});
    }
    for(const width of [1430,920,768,390,320]) {
      await page.setViewportSize({width,height:width===1430?1020:860});
      if(width!==1430) {
        await visit("START-HERE.html");
        await screen("home-"+width);
      }
      await page.goto(origin("QUESTIONS.html")+"?n=100");
      await page.locator("#detail").evaluate(e=>e.scrollIntoView());
      await screen("q-"+width);
      for(const name of preview?["SOURCES","CREDITS"]:["SOURCES","CREDITS","REGISTER","REPORT","REVIEW","PLAN","PLAN-REVIEW","PROTOCOL"]){
        await visit(name+".html");
        if(name==="SOURCES"||name==="REGISTER") {
          const box=page.locator("#term");
          await box.fill("convex cost");
          assert.match(await page.locator("#total").textContent(),/^[1-9][0-9]* of 200$/);
          await page.locator("#clear").click();
          assert.equal(await page.locator("#total").textContent(),"200 of 200");
        }else if(name==="CREDITS")assert.equal(await page.locator("li").count(),400);
        await screen(name.toLowerCase()+"-"+width);
      }
    }
    assert.deepEqual(failures,[]);
    assert.deepEqual(network,[]);
    const receipt={preview,states:checks,controls:16,grades:checks*100,views:checked.length,failures,network};
    console.log(JSON.stringify(receipt));
  }finally {await browser.close();}
};
main().catch(err=>{console.error(err);process.exitCode=1;});
