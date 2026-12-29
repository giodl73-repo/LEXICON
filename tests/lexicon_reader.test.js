"use strict";
// Exercises operate on an independent miniature catalog. No public test titles
// or judgments are available to the search implementation or the render.
const assert = require("node:assert/strict");
const test = require("node:test");
const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname,"..");
const volume = "volumes/01-structure-quantity-choice/";
const search = require("../"+volume+"lexicon-search.js");
const build = require("../tools/render_lexicon_readings.js");
const fixture=(title,text="",meta={})=>Object.freeze({title,summary:text,text,
  domain:"general",kind:"entry",recordClass:"canonical-entry",
  href:"entries/"+title+".html",path:title,...meta});
const shelf=Object.freeze([
  fixture("A café in the hills","Beside the market, two cafes accept tokens."),
  fixture("Timber","The builder stacks boards in a shed.",{domain:"craft"}),
  fixture("Boats","A press releases timber. Timber timber timber."),
  fixture("Poetry","A line and a meter.",{senses:[["short-line","Where is the break?"]]}),
  fixture("Refills","Options.",{headings:["How far is the next fountain?"],
    passages:["How far is the next fountain?"],caseIds:["fountain"],kind:"guide",recordClass:"guide"}),
  fixture("Cosmos","The planet has several moons.",{domain:"space",passages:[
    "The planet has several moons.","An ice cap covers the northern pole."]})
]);
const top=q=>search.searchRecords(shelf,q)[0]?.title;

test("folding respects token boundaries, plural forms, accents, punctuation and possessives",()=>{
  assert.equal(top("café"),"A café in the hills");
  assert.equal(top("cafe"),top("café"));
  assert.equal(top("boat's"),"Boats");
  assert.equal(top("BOARD"),"Timber");
  assert.equal(top("cat"),undefined);
  assert.equal(top("time"),undefined);
  assert.equal(top("rim"),undefined);
  assert.equal(top("lls"),undefined);
  assert.equal(top("meteor"),undefined);
  assert.equal(top("$$$$"),undefined);
  assert.equal(search.analyze("ÉCOLE – école").terms.length,1);
  assert.equal(search.analyze("ཆོས་").terms.length,1);
  assert.notDeepEqual(search.analyze("þ").terms,search.analyze("p").terms);
});
test("an isolated request word remains searchable",()=>{
  const item=fixture("A difference","Two values differ.");
  assert.equal(search.searchRecords([item],"difference")[0],item);
  assert.deepEqual(search.analyze("what's the difference between lunar and solar?").terms,["lunar","solar"]);
});
test("exact title outranks word count, exact headings have a destination",()=>{
  assert.equal(top("Timber"),"Timber");
  const q="How far is the next fountain?";
  const {spec,hits}=search.lookup(shelf,q);
  assert.equal(hits[0].r.title,"Refills");
  assert.equal(search.excerpt(hits[0].r,spec).route.href,"atlas.html#fountain");
  assert.equal(search.excerpt(hits[0].r,spec).sample,q);
  assert.equal(search.searchRecords([...shelf,fixture(q)],q)[0].title,q);
});
test("record facets, default grouping and flat ordering stay separate",()=>{
  const view=fixture("Boat deck","Craft.",{recordClass:"specialized-view",familyKind:"canonical",
    familyKey:"Boats",familyTitle:"Boats",familyHref:"entries/Boats.html"});
  const rows=[view,shelf[1],shelf[2]];
  const grouped=search.groupRecords(rows);
  assert.deepEqual(grouped.map(r=>r.key),["Boats","Timber"]);
  assert.deepEqual(grouped[0].records,[view,shelf[2]]);
  assert.equal(grouped[0].href,"entries/Boats.html");
  assert.deepEqual(search.searchRecords(shelf,"","entry","space"),[shelf[5]]);
  assert.deepEqual(search.searchRecords(shelf,"","guide"),[shelf[4]]);
  assert.deepEqual(search.searchRecords(shelf,"timber","entry","space"),[]);
  assert.equal(search.pickSurprise([view]),null);
  assert.equal(search.pickSurprise(rows,()=>0),shelf[1]);
  assert.equal(search.pickSurprise(rows,1),shelf[2]);
});
test("each search has independent scores and the original records stay immutable",()=>{
  const first=search.lookup(shelf,"timber");
  const snapshot=JSON.stringify(first.hits);
  assert.equal(search.lookup(shelf,"boats").hits[0].r.title,"Boats");
  assert.equal(JSON.stringify(search.lookup(shelf,"timber").hits),snapshot);
  assert.equal(JSON.stringify(first.hits),snapshot);
});
test("the excerpt can point to a matching sense or a later paragraph",()=>{
  const res=search.lookup(shelf,"short line");
  assert.equal(res.hits[0].r,shelf[3]);
  const s=search.excerpt(shelf[3],res.spec);
  assert.equal(s.route.href,"entries/Poetry.html#lx-sense-short-line");
  assert.ok(s.sample.includes("break"));
  assert.match(search.excerpt(shelf[5],search.analyze("northern ice")).sample,/ice cap/);
});
test("spelling assistance preserves misses and never credits a suggestion",()=>{
  for (const typo of ["timbr","timbrr","timbre","ptimber"]) {
    const {spec,hits}=search.lookup(shelf,typo);
    assert.equal(hits.length,0);
    assert.ok(search.suggestions(shelf,spec).includes("timber"));
  }
  assert.deepEqual(search.suggestions(shelf,search.analyze("timber")),[]);
  const weak=search.lookup(shelf,"timbre planet");
  assert.equal(weak.hits[0].coverage,.5);
  assert.ok(search.suggestions(shelf,weak.spec).includes("timber planet"));
});
test("sense extraction removes related links, decodes markup and rejects duplicate anchors",()=>{
  const row='<tr class="at-sense-row" id="lx-sense-heat-flux" tabindex="-1">'+
    '<td>heat-flux</td><td>Warm &amp; cold? <small><a>Try a case</a></small></td>'+
    '<td>an area</td></tr>';
  assert.deepEqual(build.senseIndex(row),[["heat-flux","Warm & cold? · an area"]]);
  assert.throws(()=>build.senseIndex(row+row),/duplicate/);
});
test("Reader inventory and references can be rebuilt without the frozen questions",()=>{
  const entries=path.join(root,"tables/entries");
  const catalog=fs.readdirSync(entries).filter(f=>f.endsWith(".md")).map(file=>{
    const key="tables/entries/"+file;
    const raw=fs.readFileSync(path.join(entries,file),"utf8");
    const title=/^# (.+)$/m.exec(raw)?.[1].replace(/\r/g,"").trim();
    return {title,path:key,recordClass:"canonical-entry",familyKey:key,href:"entries/"+file+".html"};
  });
  const {all,manifest}=build.collect(catalog);
  assert.equal(all.length,180);
  assert.equal(manifest.length,all.length+1);
  assert.equal(new Set(all.map(n=>n.section)).size,20);
  const refs=new Set();
  for (const [index,note] of all.entries()) {
    assert.ok(note.tables.length && note.sources.length && note.sections.length>=2);
    for (const t of note.tables) {
      const source=fs.readFileSync(path.join(root,t.key),"utf8");
      assert.ok(source.includes("`"+t.sense+"`"),t.sense);
    }
    note.sources.forEach(s=>{assert.equal(new URL(s.url).protocol,"https:");refs.add(s.url);});
    const rendered=build.article(note,all,index);
    assert.equal((rendered.match(/<main\b/g)||[]).length,1);
    assert.equal((rendered.match(/<h1>/g)||[]).length,1);
    assert.ok(rendered.includes("Check your reasoning"));
    assert.ok(!rendered.includes("undefined"));
    const record=build.toRecord(note);
    assert.equal(record.path,record.familyKey);
    assert.ok(!record.text.includes("https://"));
  }
  assert.ok(refs.size>=200);
});
test("Reader integration has no study, network or application storage dependency",()=>{
  for (const p of [volume+"lexicon-search.js","tools/render_lexicon_readings.js"]) {
    const source=fs.readFileSync(path.join(root,p),"utf8");
    assert.doesNotMatch(source,/fixtures\/|[\\/]target[\\/]|lexicon-reach|questions\.json|fetch\(|localStorage|XMLHttpRequest/);
  }
});
