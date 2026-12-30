"use strict";
// Offline verification of the actual publication. Runs with the inspector's local Playwright install.
const assert = require("node:assert/strict");
const {chromium} = require("../browser/inspector/node_modules/playwright");
const {pathToFileURL} = require("node:url");
const path = require("node:path");
const fs = require("node:fs");
const base=path.resolve(process.argv[2] || "target/lexicon-reader/frozen");
const file=p=>path.join(base,p);
const read=p=>fs.readFileSync(file(p),"utf8");
const url=p=>pathToFileURL(file(p)).href;
const rows=JSON.parse(read("search-index.json"));
const articles=rows.filter(r=>r.path.includes("/reader/"));
const edition=JSON.parse(read("manifest.json")).applied_readings;

async function exercise(){
  assert.equal(articles.length,edition.count);
  const browser=await chromium.launch({headless:true});
  const errors=[],network=[];
  const checks={articles:0, paragraphs:0, subject_links:0, full_text_links:0, sources:0,
    sense_links:0, case_links:0, related:0, widths:[320,375,1280], controls:[], errors, network};
  try{
    const page=await browser.newPage();
    page.setDefaultTimeout(18000);
    page.on("pageerror",err=>errors.push(err.message));
    page.on("console",msg=>{if(msg.type()==="error")errors.push(msg.text());});
    await page.route(/^https?:/,req=>{network.push(req.request().url());return req.abort();});
    const fit=async label=>{
      const over=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
      assert.ok(over<=1,label+" overflow "+over);
    };
    const viewport=async width=>{
      await page.setViewportSize({width,height:890});
      await page.emulateMedia({colorScheme:width===375?"dark":"light"});
    };
    const home=url("index.html");
    const q=page.locator("#proof-search-query");
    const first=page.locator(".proof-search__family").first();
    for(const width of checks.widths){
      await viewport(width);
      await page.goto(home+"#search");
      await q.fill("XyzzyRidge");
      await first.waitFor({state:"detached"});
      assert.match(await page.locator(".lx-caution").innerText(),/No matching words/);
      await q.fill("field XyzzyRidge");
      assert.match(await page.locator(".lx-caution").innerText(),/No indexed match.*XyzzyRidge/);
      assert.ok((await first.locator(".lx-absent").innerText()).includes("XyzzyRidge"));
      await page.locator(".lx-evidence summary").click();
      assert.match(await page.locator(".lx-evidence").innerText(),/XyzzyRidge · 0 total/);
      await fit("unseen term "+width);
      await q.fill("<b>unknownfield</b>");
      assert.equal(await page.locator(".lx-match-note b").count(),0);
      await q.fill("smapling");
      await page.locator(".lx-windows button",{hasText:/sampling/i}).first().click();
      assert.equal(await q.inputValue(),"sampling");
      await q.fill("sampling mean");
      await page.getByRole("button",{name:"Require all terms"}).click();
      assert.equal(new URL(page.url()).searchParams.get("match"),"all");
      await page.reload();
      assert.equal(await q.inputValue(),"sampling mean");
      assert.equal(await page.locator(".proof-search__family .lx-absent",{hasText:"Missing here"}).count(),0);
      await page.getByRole("button",{name:"Include partial matches"}).click();
      assert.equal(new URL(page.url()).searchParams.get("match"),null);
      await q.fill("case");
      await page.locator(".lx-windows",{hasText:"Narrow by subject"}).getByRole("button").first().click();
      assert.ok(await page.locator("#proof-search-domain").inputValue());
      await page.getByRole("button",{name:"Search all sections"}).click();
      assert.equal(await page.locator("#proof-search-domain").inputValue(),"");
      await page.selectOption("#proof-search-kind","reader");
      await page.selectOption("#proof-search-view","records");
      assert.ok(await page.locator(".lx-flat").count());
      assert.equal(await page.locator(".proof-search__family").count(),0);
      await fit("record filter "+width);
      const target=articles.find(r=>r.passages.some(p=>p.includes("NOT EXISTS")));
      await page.goto(home+"?q="+encodeURIComponent(target.title)+"#search");
      assert.equal(await first.getAttribute("data-family-key"),target.path);
      await fit("full question "+width);
      const jump=first.locator(".lx-takeaway a").first();
      const anchor=(await jump.getAttribute("href")).split("#")[1];
      assert.match(anchor,/^lx-passage-\d+$/);
      const excerpt=await first.locator(".lx-answer").textContent();
      await jump.click();
      await page.locator(".lx-prose :target").waitFor({state:"visible"});
      assert.equal(await page.locator(".lx-prose :target").textContent(),excerpt);
      await page.locator(".lx-experiment summary").click();
      assert.ok(await page.locator(".lx-experiment details>p").isVisible());
      await fit("code and exercise "+width);
      await page.locator(".lx-sources a[href*='#lx-sense-']").first().click();
      await page.locator('[id^="lx-sense-"]:target').first().waitFor({state:"visible"});
      await page.goBack();
      await page.locator(".lx-sources a[href*='atlas.html#']").first().click();
      await page.locator(".at-ready .at-case:visible").first().waitFor({state:"visible"});
      assert.equal(await page.locator(".at-case:visible").first().getAttribute("id"),new URL(page.url()).hash.slice(1));
      await page.goto(url("readings.html"));
      assert.equal(await page.locator(".lx-topics a").count(),edition.sections);
      assert.equal(await page.locator(".lx-shelf li").count(),articles.length);
      await fit("shelves "+width);
      checks.controls.push(width);
    }
    await viewport(320);
    const targets=new Map();
    for(const article of articles){
      await page.goto(url(article.href));
      const meta=await page.evaluate(()=>({
        header:document.querySelector("h1").textContent,
        paragraphs:[...document.querySelectorAll('.lx-prose [id^="lx-passage-"]')].map(e=>[e.id,e.textContent]),
        links:[...document.querySelectorAll("a")].map(a=>[a.getAttribute("href"),a.textContent,!!a.closest(".lx-sources")]),
        overflow:document.documentElement.scrollWidth-innerWidth
      }));
      assert.equal(meta.header,article.title);
      assert.ok(meta.overflow<=1,article.href+" overflow "+meta.overflow);
      assert.deepEqual(meta.paragraphs,article.passages.map((p,i)=>["lx-passage-"+(i+1),p]));
      checks.paragraphs+=meta.paragraphs.length;
      for(const [href,label,side] of meta.links){
        assert.ok(label.trim(),article.href);
        const dest=new URL(href,url(article.href));
        if(dest.protocol==="https:"){
          if(side)checks.sources++;
          continue;
        }
        assert.equal(dest.protocol,"file:");
        const root=url("index.html").replace(/index\.html$/,"");
        assert.ok(dest.href.startsWith(root));
        const key=decodeURIComponent(dest.href.slice(root.length).split("#")[0]);
        if(!targets.has(key)) targets.set(key,read(key));
        if(dest.hash) assert.ok(targets.get(key).includes('id="'+dest.hash.slice(1)+'"'),article.href+" -> "+href);
        if(side && dest.hash.startsWith("#lx-sense-")) checks.sense_links++;
        if(side && key==="atlas.html") checks.case_links++;
        if(side && key.startsWith("readings/")) checks.related++;
        if(key==="readings.html" && dest.hash)checks.subject_links++;
        checks.full_text_links++;
      }
      checks.articles++;
    }
    assert.equal(checks.sense_links,edition.table_senses);
    assert.equal(checks.case_links,edition.case_links);
    assert.equal(checks.subject_links,articles.length);
    assert.equal(checks.articles,articles.length);
    assert.deepEqual(errors,[]);
    assert.deepEqual(network,[]);
    return checks;
  } finally {await browser.close();}
}
exercise().then(result=>console.log(JSON.stringify(result,null,2))).catch(error=>{
  console.error(error);
  process.exitCode=1;
});
