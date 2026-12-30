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
  fixture("Boats","A press at work.",{text:"A press releases timber. Timber timber timber."}),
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
test("a whole phrase in the body beats scattered mentions and respects token boundaries",()=>{
  const body=fixture("Shelter","", {text:"Question. Which trees line the path? Start here."});
  const prefix=fixture("A park","",{text:"Which trees line the pathway?"});
  const scattered=fixture("Trees along the path","A line of trees. The path turns right.");
  const q="Which trees line the path?";
  const records=[prefix,scattered,body];
  assert.deepEqual(search.searchRecords(records,q),[body,scattered,prefix]);
  assert.equal(search.searchRecords(records,"trees path")[0],scattered);
  assert.equal(search.searchRecords([...records,fixture(q)],q)[0].title,q);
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
  assert.equal(all.length,400);
  // Each sim-81 shelf is an unchanged prefix. The digest covers shelf metadata
  // and the ordered 308 paths independently of the assessment fixtures.
  const inventory=JSON.parse(fs.readFileSync(path.join(root,volume,"reader/sections.json"),"utf8"));
  const priorSizes=[17,17,17,14,15,14,17,16,16,16,15,16,15,15,15,14,14,15,15,15];
  const previousEdition=inventory.map((s,i)=>{
    assert.equal(s.readings.length,20,s.id);
    return {...s,readings:s.readings.slice(0,priorSizes[i])};
  });
  const earlierIds=new Set(previousEdition.flatMap(s=>s.readings));
  assert.equal(earlierIds.size,308);
  assert.equal(require("node:crypto").createHash("sha256")
    .update(JSON.stringify(previousEdition,null,2)+"\n").digest("hex"),
    "b8d55fbe7c1a22a9f39ac5666075f75262d091b596e27c38ef027883928715cf");
  const ledger=JSON.parse(fs.readFileSync(path.join(root,"guides/atlas/ledger.json"),"utf8"));
  const references=new Map(ledger.guides.flatMap(g=>g.cases.map(c=>[c.id,new Set(c.senses)])));
  for(const n of all.filter(n=>!earlierIds.has(n.id))){
    assert.ok(n.examples.length && n.sources.length>=2,n.id);
    for(const example of n.examples){
      const senses=references.get(example.href.split("#")[1]);
      assert.ok(n.tables.some(t=>senses.has("sense:"+path.basename(t.key,".md")+"/"+t.sense)),
        n.id+" should teach a sense actually used by "+example.href);
    }
  }
  const previous=JSON.parse(fs.readFileSync(path.join(root,volume,"editions/sim-80/sections.json"),"utf8"));
  assert.equal(previous.flatMap(s=>s.readings).length,180);
  for (const s of previous) {
    const now=all.filter(r=>r.section.id===s.id).map(r=>r.id);
    assert.deepEqual(now.slice(0,s.readings.length),s.readings);
  }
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
    // The mathematical term "undefined" can be valid prose.
    assert.doesNotMatch(rendered,/(?:="[^"]*undefined|>\s*undefined\s*<)/);
    const record=build.toRecord(note);
    assert.equal(record.path,record.familyKey);
    assert.equal(record.passages[0],record.summary);
    assert.ok(rendered.includes(build.inline(note.summary)));
    assert.equal(record.passages.length,(rendered.match(/id="lx-passage-/g)||[]).length);
    for (const [i,p] of record.passages.entries()) {
      assert.ok(rendered.includes('id="lx-passage-'+(i+1)+'"'));
      assert.equal(p.includes("\x60"),false);
    }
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

test("record evidence separates common words, incidental mentions and gaps",()=>{
  const {spec,hits}=search.lookup(shelf,"Timber meteor options");
  const info=search.inspectTerms(spec,hits);
  assert.deepEqual(info.map(t=>[t.any,t.prominent]),[[2,1],[0,0],[1,1]]);
  const [owner,mention]=[1,2].map(i=>search.evidence(spec,hits.find(h=>h.r===shelf[i])));
  assert.deepEqual(owner.missing,["meteor","options"]);
  assert.deepEqual(owner.mentions,[]);
  assert.equal(owner.thin,true);
  assert.deepEqual(mention.mentions,["Timber"]);
  const filtered=search.lookup(shelf,"timber","entry","space");
  assert.equal(search.inspectTerms(filtered.spec,filtered.hits)[0].any,0);
});
test("a standalone definition can lead a longer compound, exact titles still win",()=>{
  const bank=fixture("Pool and pond","Pool names a body of water.");
  const table=fixture("Pool table","Pool table dimensions. Pool, pool, pool.");
  const rows=[table,bank];
  assert.equal(search.lookup(rows,"pool").hits[0].r,bank);
  assert.equal(search.lookup(rows,"pool table").hits[0].r,table);
  const single=fixture("Pool","A surface.");
  assert.equal(search.lookup([...rows,single],"pool").hits[0].r,single);
});
test("an ordinary body mention has a readable, bounded excerpt",()=>{
  const entry=fixture("Buttons","How to repair a coat.",{text:"thread ".repeat(128)+" coral clasp "+" sleeve".repeat(140)});
  const result=search.lookup([entry],"coral clasps");
  const {sample,route}=search.excerpt(entry,result.spec);
  assert.ok(sample.includes("coral clasp"));
  assert.ok(sample.length<350);
  assert.equal(route.href,entry.href);
  assert.equal(search.evidence(result.spec,result.hits[0]).thin,true);
});
test("reading excerpts link to their actual paragraph and code stays inert",()=>{
  const reading=fixture("Tide","Water moves.",{recordClass:"reader-record",
    passages:["Water moves.","The moon appears.","Check a winter tide."]});
  assert.equal(search.excerpt(reading,search.analyze("moon")).route.href,reading.href+"#lx-passage-2");
  assert.equal(search.excerpt(reading,search.analyze("winter tide")).route.href,reading.href+"#lx-passage-3");
  assert.equal(build.inline("In \x60x < y && z\x60"),"In <code>x &lt; y &amp;&amp; z</code>");
  assert.throws(()=>build.inline("An open \x60code"),/Unclosed/);
});
test("another example must share both a Table and a sense",()=>{
  const note=(id,href)=>({id,title:id,tables:[{href,sense:href.split("#")[1]}]});
  const [current,other,sibling,peer]=[note("base","a#heat"),note("other","b#heat"),
    note("sibling","a#cool"),note("peer","a#heat")];
  assert.equal(build.sameSense(current,[current,other,sibling]),"");
  const html=build.sameSense(current,[current,other,sibling,peer]);
  assert.ok(html.includes("peer.html") && !html.includes("sibling.html") && !html.includes("base.html"));
});

test("the labels preserve the query's own capitals, script and accent marks",()=>{
  const terms=search.analyze("Which Écoles use GIS and R?");
  assert.deepEqual([...terms.labels.values()],["Écoles","use","GIS","R"]);
  assert.deepEqual(search.inspectTerms(terms,[]).map(t=>t.word),["Écoles","use","GIS","R"]);
});
test("a mathematical mean remains a topic while a request verb can drop out",()=>{
  assert.deepEqual(search.analyze("sample mean").terms,["sample","mean"]);
  assert.deepEqual(search.analyze("mean vs median").terms,["mean","median"]);
  assert.deepEqual(search.analyze("what does pressure mean?").terms,["pressure"]);
  assert.deepEqual(search.analyze("what does the sample mean measure?").terms,["sample","mean","measure"]);
});
