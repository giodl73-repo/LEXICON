"use strict";

// Exercise the offline scorecard as extracted, including the actual links to the book.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const {pathToFileURL, fileURLToPath} = require("node:url");
const {chromium} = require("../browser/inspector/node_modules/playwright");
const root = path.resolve(process.argv[2] || "target/lexicon-questions-100/packet");
const url = pathToFileURL(path.join(root, "START-HERE.html")).href;
const load = p => JSON.parse(fs.readFileSync(path.join(root, p), "utf8"));
const questions = load("data/questions.json");
const judgments = load("data/review.json").assessments;
const scores = load("data/scores.json");
const lists = load("data/routes.json");
const pages = new Map(load("site/search-index.json").map(r => [r.familyKey,r.familyHref]));

async function inspect(page, mode) {
  await page.locator('#modes [data-mode="'+mode+'"]').click();
  const tally = await page.locator("#totals b").allTextContents();
  const expected = mode === "bm25" ? scores.bm25 : scores.waves[3][mode];
  assert.deepEqual(tally, ["direct","partial","miss"].map(s=>String(expected[s])));
  await page.locator(".task").evaluateAll(items => items.forEach(d => {d.open=true;}));
  await page.waitForFunction(()=>document.querySelectorAll(".task .answer").length===100);
  const seen = await page.locator(".task").evaluateAll(items => items.map(d=>({
    id:d.id,
    title:d.querySelector(".qtitle").textContent,
    grade:d.querySelector("summary .badge").textContent.toLowerCase(),
    via:d.querySelector(".ways [aria-pressed=true]").dataset.via,
    rows:[...d.querySelectorAll(".rank a")].map(a=>a.getAttribute("href")),
    anchors:[...d.querySelectorAll(".passage p")].map(a=>a.textContent.slice(1,-1)),
    by:[...d.querySelectorAll(".by a")].map(a=>a.getAttribute("href")),
    body:d.innerText,
    reruns:[...d.querySelectorAll('a[href^="site/index.html?q="]')].map(a=>a.href)
  })));
  assert.equal(seen.length, 100);
  for (const [i, row] of seen.entries()) {
    const q=questions[i], review=judgments[i], grade=scores.rows[i];
    assert.equal(row.id,"q-"+q.n);
    assert.equal(row.title,q.question);
    assert.equal(row.grade,mode==="bm25"?grade.bm25.grade:grade[mode][3].grade);
    assert.equal(row.via,mode);
    const targets=mode==="both"?[6,7]:mode==="bm25"?[8]:[6];
    const destinations=targets.flatMap(j=>lists[i].routes[j].slice(0,5).map(p=>"site/"+pages.get(p)));
    assert.deepEqual(row.rows,destinations,"Ranked pages for "+q.n);
    assert.deepEqual(row.anchors.sort(),review.passages.map(v=>v.anchor).sort());
    assert.deepEqual(row.by,[q.source,q.profile,q.license_url]);
    assert(row.body.includes(q.requirement),q.n);
    assert(row.body.includes(review.assessment),q.n);
    assert(!row.body.replace(review.assessment, "").includes("undefined"),q.n);
    assert.deepEqual(row.reruns.map(h=>new URL(h).searchParams.get("q")),[q.question,q.retry]);
    assert(row.reruns.every(h=>new URL(h).hash==="#search"));
  }
  const links=await page.locator("a[href]").evaluateAll(as=>[...new Set(as.map(a=>a.href))]);
  for (const h of links) {
    const here=new URL(h);
    if (here.protocol==="https:") continue;
    assert.equal(here.protocol,"file:");
    assert(!path.relative(root,fileURLToPath(here)).startsWith(".."),h);
    assert(fs.existsSync(fileURLToPath(here)),h);
  }
  await page.locator(".task").evaluateAll(items=>items.forEach(d=>{d.open=false;}));
  console.log("All 100",mode,"cards matched titles, scores, links, passages, comments and attribution");
  return seen.flatMap((r,i)=>r.reruns.map((href,j)=>({href,i,j})));
}

async function replay(page, links) {
  for (const {href,i,j} of links) {
    await page.goto(href,{waitUntil:"load"});
    const got=await page.evaluate(()=>({
      term:document.getElementById("proof-search-query").value,
      status:document.getElementById("proof-search-status").textContent,
      view:document.getElementById("proof-search-view").value,
      list:[...document.querySelectorAll(".proof-search__family-heading > a")].map(a=>a.getAttribute("href"))
    }));
    assert.equal(got.term,j===0?questions[i].question:questions[i].retry);
    assert(got.status.trim());
    assert.equal(got.view,"families");
    assert.deepEqual(got.list,lists[i].routes[6+j].map(p=>pages.get(p)),href);
  }
  console.log("All",links.length,"deep links opened exactly the captured results in the repaired copy");
}

async function check() {
  const browser=await chromium.launch({headless:true});
  const errors=[];
  try {
    const ctx=await browser.newContext({viewport:{width:1400,height:1000}});
    await ctx.route(/^https?:/,r=>{errors.push("External request "+r.request().url());return r.abort();});
    ctx.on("page",p=>{
      p.on("console",m=>{if(m.type()==="error")errors.push(m.text());});
      p.on("pageerror",e=>errors.push(e.message));
      p.setDefaultTimeout(15000);
    });
    const page=await ctx.newPage();
    await page.goto(url);
    const count=async n=>{
      assert.equal(await page.locator("#results .task").count(),n);
      assert.equal(await page.locator("#grid button:enabled").count(),n);
      assert.equal(await page.locator("#grid button").count(),100);
    };
    await count(100);
    const links=await inspect(page,"title");
    await inspect(page,"both");
    await inspect(page,"bm25");
    await page.locator('[data-mode="title"]').click();
    for(const [value,n] of Object.entries({direct:11,partial:9,miss:80,buried:5,buriedpart:12,unresolved:63,changed:5,all:100})){
      await page.selectOption("#result",value);
      await count(n);
    }
    for (const [kind,count_] of Object.entries(scores.by_task)){
      await page.selectOption("#kind",kind);
      await count(count_.n);
    }
    await page.locator("#clear").click();
    for (const area of Object.keys(scores.by_area)){
      await page.selectOption("#area",area);
      await count(10);
    }
    await page.locator("#clear").click();
    await page.fill("#query","zzzz_no_match");
    await count(0);
    await page.fill("#query","57");
    await count(1);
    await page.locator('.cell[data-n="57"]').click();
    await page.locator("#q-57[open] .answer").waitFor();
    assert.equal(await page.evaluate(()=>document.activeElement.closest("details")?.id),"q-57");
    assert.match(await page.locator("#q-57 .passage").first().innerText(),/Rank 11/);
    await page.locator('#q-57 [data-via="both"]').click();
    assert.match(await page.locator("#q-57 .passage").first().innerText(),/Retry · Rank 1\b/);
    await page.locator('#q-57 [data-via="title"]').click();
    await page.locator('#diagnose [data-value="unresolved"]').click();
    await count(63);
    await page.getByText("See a new answer",{exact:true}).click();
    await page.locator("#q-76[open] .answer").waitFor();
    await count(100);
    await page.locator("#q-76 .passage a").first().click();
    assert(page.url().includes("motion-blur.html"),page.url());
    assert((await page.locator("main").innerText()).includes("Compare the directions of streaks"));
    await page.goto(url+"#q-76");
    await page.locator("#q-76[open] .answer").waitFor();
    for (const width of [320,375,768,1024,1400]){
      await page.setViewportSize({width,height:880});
      await page.emulateMedia({colorScheme:width % 2?"dark":"light"});
      const measure=await page.evaluate(()=>({
        width:document.documentElement.scrollWidth,
        inner:window.innerWidth,
        body:document.querySelector("#q-76 .answer").offsetWidth,
        numbers:[...document.querySelectorAll("#grid button")].filter(b=>b.scrollWidth>b.offsetWidth+1).length
      }));
      assert.equal(measure.width,measure.inner,"Page overflow at "+width);
      assert(measure.body>0 && measure.body<=width);
      assert.equal(measure.numbers,0,"Grid overflow at "+width);
    }
    await page.locator("#q-76 .answer aside a[href^='site/index.html']").first().click();
    await page.waitForURL(u=>u.pathname.endsWith("/site/index.html")&&u.searchParams.get("q")===questions[75].question,{waitUntil:"load"});
    await page.locator("#proof-search-results .proof-search__family-heading").first().waitFor();
    assert.equal(await page.locator("#proof-search-query").inputValue(),questions[75].question);
    assert.match(await page.locator(".proof-search__family-heading > a").first().getAttribute("href"),/motion-blur/);
    console.log("OK filters, keyboard focus target, example evidence, ranked search and 5 viewport widths");
    if (!process.argv.includes("--quick")) await replay(page,links);
    assert.deepEqual(errors,[]);
    console.log("No browser errors or external requests");
  } finally {await browser.close();}
}

check().catch(e=>{console.error(e);process.exitCode=1;});
