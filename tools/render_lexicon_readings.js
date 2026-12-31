"use strict";

// Build the Reader's applied readings into the same local book as Tables and Atlas.
// Inputs are published text, Table identifiers and the Atlas ledger. No evaluation files.
const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const { createHash } = require("node:crypto");
const root = path.resolve(__dirname, "..");
const volume = "volumes/01-structure-quantity-choice/reader";
const read = f=>fs.readFileSync(f, "utf8").replace(/\r\n/g,"\n");
const write = (f,s)=>fs.writeFileSync(f,s,"utf8");
const digest = f=>createHash("sha256").update(fs.readFileSync(f)).digest("hex");
const esc = x=>String(x).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const dir = path.join(root,volume);
// sim-80 keeps its original order, sources, CSS and search API. Only the
// inventory and assets differ. The Markdown is shared across editions.
const edition = require.main===module && process.argv[4] || "sim-82";
assert(["sim-80","sim-81","sim-82"].includes(edition),"Unknown Reader edition");
const legacy = edition==="sim-80";
const inventory = legacy ? path.posix.dirname(volume)+"/editions/sim-80/sections.json" : volume+"/sections.json";
const shelves = JSON.parse(read(path.join(root,inventory)));
const ledger = JSON.parse(read(path.join(root,"guides/atlas/ledger.json")));
const cases = new Map(ledger.guides.flatMap(g=>g.cases.map(c=>[c.id, {...c, guide:g.id}])));
const slug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
function inline(t) {
  const pieces=t.split("\x60");
  assert(pieces.length%2===1,"Unclosed code span");
  return pieces.map((p,i)=>i%2?"<code>"+esc(p)+"</code>":esc(p)).join("");
}
const prose=t=>t.replace(/\x60/g,"");

function split(s,marker,where) {
  const parts=s.split(marker);
  assert.equal(parts.length,2,where+": expected one "+marker.trim());
  return parts;
}
function parse(source,raw,books) {
  const [intro,rest]=split(raw.trim(),"\n\n## Change one thing\n\n",source);
  const [quiz,tail]=split(rest,"\n\n## Follow the Tables\n\n",source);
  const [links,refs]=split(tail,"\n\n## Sources\n\n",source);
  const [head,...body]=intro.split("\n\n## ");
  const [title,summary]=split(head,"\n\n",source);
  assert(/^# [^\n]+$/.test(title) && !summary.includes("\n"),source);
  assert(summary.length>55 && summary.length<550,source+" introduction");
  const sections=body.map(chunk=>{
    const [label,...paragraphs]=chunk.split("\n\n");
    assert(label.length>1 && !label.includes("\n") && paragraphs.length &&
           paragraphs.every(p=>p.length>20 && !p.includes("\n")),source+" "+label);
    return {label,paragraphs};
  });
  assert(sections.length>=2,source+" needs a contrast or boundary");
  const [question,reason]=split(quiz,"\n\n",source);
  assert(question.endsWith("?") && reason.length>=35,source+" exercise");
  const tables=[], examples=[];
  for (const line of links.split("\n")) {
    const table=line.match(/^- \[(.+?)\]\(\.\.\/\.\.\/\.\.\/\.\.\/(tables\/[^)]+\.md)\) · `([a-z0-9-]+)`$/);
    if (table) {
      const [,name,key,sense]=table;
      const owner=books.get(key);
      assert(owner && owner.recordClass==="canonical-entry" && owner.familyKey===key,source+" "+key);
      assert.equal(owner.title,name,source+" owner title");
      tables.push({key,title:name,sense,href:owner.href+"#lx-sense-"+sense});
      continue;
    }
    const run=line.match(/^- \[(.+?)\]\(\.\.\/\.\.\/\.\.\/\.\.\/guides\/atlas\/([a-z0-9-]+)\.md#([a-z0-9-]+)\)$/);
    assert(run,source+" bad reference "+line);
    const [,name,guide,id]=run, example=cases.get(id);
    assert(example && example.guide===guide && example.question===name,source+" "+id);
    examples.push({key:"guides/atlas/"+guide+".md",title:name,href:"atlas.html#"+id});
  }
  assert(tables.length,source+" requires a Table");
  const sources=refs.split("\n").map(line=>{
    const m=line.match(/^- \[(.+?)\]\((https?:\/\/[^\s]+)\)$/);
    assert(m,source+" source "+line);
    const u=new URL(m[2]);
    assert(!u.username && !u.password && u.protocol==="https:" && !/(stackexchange\.com|stackoverflow\.com)$/.test(u.hostname),
      source+" use primary domain references");
    return {label:m[1],url:m[2]};
  });
  assert(new Set(sources.map(s=>s.url)).size===sources.length,source+" duplicate source");
  return {title:title.slice(2),summary,sections,question,reason,tables,examples,sources};
}

function collect(records) {
  const books=new Map(records.map(r=>[r.path,r]));
  const all=[];
  const manifest=[{path:inventory,sha256:digest(path.join(root,inventory))}];
  const seen=new Set();
  const ids=new Set();
  for (const section of shelves) {
    assert(slug.test(section.id) && !seen.has(section.id) && section.title && section.description);
    seen.add(section.id);
    if (!legacy) assert.deepEqual(fs.readdirSync(path.join(dir,section.id)).filter(f=>f.endsWith(".md")).sort(),
                     section.readings.map(id=>id+".md").sort(),section.id+" inventory");
    for (const id of section.readings) {
      assert(slug.test(id) && !ids.has(id),id);
      ids.add(id);
      const source=[volume,section.id,id+".md"].join("/");
      manifest.push({path:source,sha256:digest(path.join(root,source))});
      const note=parse(source,read(path.join(root,source)),books);
      all.push({...note,id,source,section,href:"readings/"+id+".html"});
    }
  }
  assert(all.length && new Set(all.map(n=>n.title)).size===all.length,"unique readings");
  const otherDirs=fs.readdirSync(dir,{withFileTypes:true}).filter(d=>d.isDirectory()&&!seen.has(d.name));
  if (!legacy) assert(!otherDirs.length,"unregistered reading sections");
  return {all,manifest};
}

function toRecord(note) {
  const headings=note.sections.map(s=>s.label);
  const passages=[note.summary,...note.sections.flatMap(s=>s.paragraphs)].map(prose);
  const text=[note.title,note.summary,...note.sections.flatMap(s=>[s.label,...s.paragraphs]),note.question,note.reason].join(" ");
  const related=[...note.tables.slice(0,1).map(t=>({title:"Table · "+t.title,href:t.href})),
    ...note.examples.slice(0,1).map(e=>({title:"Try a case",href:e.href}))];
  return {title:note.title,path:note.source,kind:"reader",domain:note.section.id,
    recordClass:"reader-record",maturity:"candidate",summary:prose(note.summary),text:prose(text),headings,passages,
    anchor:"read-"+note.id,href:note.href,familyKey:note.source,familyKind:"reader",
    familyTitle:note.title,familyHref:note.href,related};
}

// Use the same marked-up sense rows the reader can follow offline. Ignore
// cross-links inserted into a cell by the Atlas when quoting the row.
function senseIndex(page) {
  const decode=s=>s.replace(/<small\b[^>]*>[\s\S]*?<\/small>/g,"")
    .replace(/<[^>]+>/g,"").replace(/\s+/g," ").trim()
    .replace(/&(quot|apos|amp|lt|gt|nbsp|#(?:x[0-9a-f]+|\d+));/gi, (_,key)=>{
      if (key.startsWith("#")) return String.fromCodePoint(
        /^#x/i.test(key) ? parseInt(key.slice(2),16) : parseInt(key.slice(1),10));
      return {quot:'"',apos:"'",amp:"&",lt:"<",gt:">",nbsp:" "}[key.toLowerCase()];
    });
  const senses=[];
  for (const m of page.matchAll(/<tr\b[^>]*\bid="lx-sense-([a-z0-9-]+)"[^>]*>([\s\S]*?)<\/tr>/g)) {
    const cells=[...m[2].matchAll(/<td\b[^>]*>([\s\S]*?)<\/td>/g)].map(c=>decode(c[1]));
    assert(cells.length>=2 && cells[1], "Empty sense row "+m[1]);
    const parts=[cells[1]];
    if (cells.length===3 && cells[2] && cells[2].length<160) parts.push(cells[2]);
    senses.push([m[1], parts.join(" · ")]);
  }
  assert.equal(new Set(senses.map(v=>v[0])).size,senses.length,"duplicate sense id");
  return senses;
}

function publication(base,all,site) {
  const guides=new Map(ledger.guides.map(g=>["guides/atlas/"+g.id+".md",g.cases]));
  return [...base.map(record=>{
    if (guides.has(record.path)) {
      const rows=guides.get(record.path), questions=rows.map(c=>c.question);
      return {...record,headings:questions,passages:questions,caseIds:rows.map(c=>c.id)};
    }
    if (record.recordClass==="canonical-entry") {
      const senses=senseIndex(read(path.join(site,record.href)));
      assert(senses.length,record.path+" has no visible sense row");
      return {...record,senses};
    }
    return record;
  }),...all.map(toRecord)];
}
const a = (href,text,cls="")=>'<a'+(cls?' class="'+cls+'"':'')+' href="'+esc(href)+'">'+esc(text)+'</a>';
function page(title,content,prefix) {
  const nav=[["tables.html","Tables"],["reader.html","Reader"],["atlas.html","Atlas"],
             ["compose.html","Work with a question"],["index.html#search","Search"],["readings.html","Readings"]];
  return `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} · Lexicon Reader</title>
<link rel="stylesheet" href="${prefix}assets/site.css">
</head>
<body class="proof-site reader-ready">
<a class="site-skip" href="#main-content">Skip to content</a>
<header class="site-header"><div class="site-header__inner">
<a class="site-brand" href="${prefix}index.html">Lexicon</a>
<nav class="site-nav" aria-label="Primary">${nav.map(([p,t])=>a(prefix+p,t)).join("")}</nav></div></header>
<main id="main-content" class="site-main lx-reading">${content}</main>
<footer class="lx-colophon">Lexicon Reader · Candidate teaching material · ${a(prefix+"reader.html","Reader contents")} · ${a(prefix+"index.html#search","Search the reference")} · Content © 2026 Gio Della-Libera · <a rel="license" href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></footer>
</body></html>\n`;
}

function sameSense(note,neighbors) {
  // A cross-reference here must identify the same Table AND the same named sense.
  const rows=neighbors.filter(n=>n!==note).map(n=>{
    const common=n.tables.filter(t=>note.tables.some(a=>a.href===t.href));
    return {n,common};
  }).filter(r=>r.common.length).sort((a,b)=>b.common.length-a.common.length ||
      a.n.id.localeCompare(b.n.id,"en")).slice(0,2);
  if (!rows.length) return "";
  return '<h2>Same sense, another example</h2><ul>'+rows.map(({n,common})=>
    "<li>"+a(n.id+".html",n.title)+"<small>"+esc(common[0].sense.replaceAll("-"," "))+
    "</small></li>").join("")+"</ul>";
}

function article(note,all,index) {
  const perShelf=all.filter(n=>n.section===note.section);
  const local=perShelf.indexOf(note);
  let ordinal=0;
  const target=()=>legacy?"":' id="lx-passage-'+(++ordinal)+'" tabindex="-1"';
  const para=rows=>rows.map(t=>'<p'+(/^\x60[^\x60]+\x60$/.test(t)?' class="lx-block"':'')+
    target()+'>'+inline(t)+'</p>').join("\n");
  const previous=all[index-1],next=all[index+1];
  const side=note.tables.map(t=>`<li>${a("../"+t.href,t.title)}<small>${esc(t.sense.replaceAll("-"," "))}</small></li>`).join("");
  const casesSection=note.examples.length?`<h2>Open a worked case</h2>
    <ul>${note.examples.map(e=>"<li>"+a("../"+e.href,e.title)+"</li>").join("")}</ul>`:"";
  return page(note.title,`
<nav class="lx-crumb" aria-label="Reading path">${a("../readings.html","Readings")} <span>/</span>
 ${a("../readings.html#"+note.section.id,note.section.title)}
 <span>·</span> ${local+1} of ${perShelf.length}</nav>
<article class="lx-story" id="read-${note.id}">
  <div class="lx-prose">
    <p class="lx-cap">Lexicon Reader</p>
    <h1>${esc(note.title)}</h1>
    <p class="lx-lead"${target()}>${inline(note.summary)}</p>
    ${note.sections.map(s=>"<h2>"+esc(s.label)+"</h2>\n"+para(s.paragraphs)).join("\n")}
    <section class="lx-experiment" aria-label="Self check">
      <h2>Change one thing</h2>
      <p>${esc(note.question)}</p>
      <details><summary>Check your reasoning</summary><p>${esc(note.reason)}</p></details>
    </section>
  </div>
  <aside class="lx-sources">
    <h2>Follow the Tables</h2><ul>${side}</ul>
    ${casesSection}${legacy?"":sameSense(note,perShelf)}
    <h2>Sources</h2>
    <ol>${note.sources.map(s=>"<li>"+a(s.url,s.label)+"</li>").join("")}</ol>
    <p class="lx-small">Source links open online. This reading applies the linked senses to a bounded example. The worked exercise is editorial.</p>
  </aside>
</article>
<nav class="lx-next" aria-label="More readings">
  ${previous?a(previous.id+".html","← "+previous.title):a("../readings.html","← All readings")}
  ${next?a(next.id+".html",next.title+" →"):a("../readings.html","All readings →")}
</nav>`,"../");
}

function contents(all) {
  return page("Readings",`
<div class="lx-intro">
  <p class="lx-cap">Lexicon Reader · ${all.length} readings</p>
  <h1>What would change your answer?</h1>
  <p class="lx-lead">Start with a distinction, try it in an example, then change one detail. Each reading points back to the precise senses it uses.</p>
</div>
<nav class="lx-topics" aria-label="Browse by subject">
${shelves.map(s=>a("#"+s.id,s.title)).join("\n")}
</nav>
${shelves.map((section,i)=>`<section class="lx-shelf" id="${section.id}"><div>
 <span class="lx-cap">${String(i+1).padStart(2,"0")} / ${shelves.length}</span>
 <h2>${esc(section.title)}</h2><p>${esc(section.description)}</p>
 </div><ul>
 ${all.filter(n=>n.section===section).map(n=>"<li>"+a(n.href,n.title)+"</li>").join("\n")}
 </ul></section>`).join("\n")}
<p>${a("#main-content","Return to subjects ↑")}</p>`,"");
}

function injectOnce(html,pattern,to,where) {
  const next=html.replace(pattern,to);
  assert(next!==html,"Could not find "+where);
  return next;
}

function render(output,proof) {
  const f=p=>path.join(output,p);
  const base=JSON.parse(read(f("search-index.json")));
  assert(!base.some(r=>r.path.startsWith(volume+"/")),"regenerate base files before adding readings");
  const {all,manifest}=collect(base);
  const books=new Map(base.map(r=>[r.path,r]));
  const records=publication(base,all,output);
  const inbound=new Map();
  fs.mkdirSync(f("readings"),{recursive:true});
  for (const [i,note] of all.entries()) {
    for (const t of [...note.tables,...note.examples]) {
      const r=books.get(t.key);
      assert(r,t.key);
      if (t.sense) {
        assert(read(f(r.href)).includes('id="lx-sense-'+t.sense+'"'),note.id+": "+t.href);
      }
      if (!inbound.has(r.href)) inbound.set(r.href,new Set());
      inbound.get(r.href).add(note);
    }
    write(f(note.href),article(note,all,i));
  }
  assert.deepEqual(fs.readdirSync(f("readings")).sort(),all.map(n=>n.id+".html").sort(),"stale Reader output");
  write(f("readings.html"),contents(all));
  for (const [href,notes] of inbound) {
    const links=Array.from(notes,n=>"<li>"+a("../"+n.href,n.title)+"</li>").join("");
    const region='<aside class="table-navigator lx-inbound"><strong>Apply this idea in Lexicon Reader</strong><ul>'+links+'</ul></aside>';
    write(f(href),injectOnce(read(f(href)),/(<main\b[^>]*>)/,m=>m+region,href));
  }

  const teaser=`<section class="lx-prompt">
    <div><p class="lx-cap">Applied readings</p><h2>Work through a distinction</h2>
    <p>Read a concrete example, change a condition and check your reasoning.</p></div>
    ${a("readings.html","Explore "+all.length+" readings →","lx-button")}
  </section>`;
  write(f("reader.html"),injectOnce(read(f("reader.html")),/(<main\b[^>]*>)/,m=>m+teaser,"Reader introduction"));
  let home=read(f("index.html"));
  const pos=home.indexOf('<div id="search">');
  const end=home.indexOf("</section>",pos);
  assert(pos!==-1 && end>pos,"search form");
  const suffix=home.slice(end).match(/^<\/section>\s*<\/div>/);
  assert(suffix,"search wrapper");
  const form=home.slice(pos,end+suffix[0].length)
    .replace("Search the Tables</h2>","Ask Lexicon</h2>")
    .replace("Search terms","Question or terms")
    .replace("Search the source Tables and clearly labelled examples. Results open dedicated reading pages.",
      "Search Tables, readings and cases. The highlighted words show where to look. Open the page to check the reasoning.")
    .replace(/placeholder="[^"]+"/,'placeholder="Try two ideas together, or enter a full question"')
    .replace(/<p class="proof-search__families-boundary">[^<]*<\/p>/,
      '<p class="proof-search__families-boundary">Each Table and its views belong to one group. Readings and guides have their own links.</p>');
  home=home.slice(0,pos)+home.slice(end+suffix[0].length);
  home=injectOnce(home,'<section id="choose"',m=>form+teaser+m,"home search");
  write(f("index.html"),home);

  // The proof and the site use one ranked catalog. Each Reader result has a real page.
  const catalog=JSON.stringify(records).replace(/</g,"\\u003c");
  const boot=/window\.(LEXICON|FACTORIUM|FORMARIUM)_SEARCH_INDEX=\[[^\r\n]*?\];(?=\r?\n|<\/script>)/;
  for (const target of [f("assets/site-data.js"),proof]) {
    const original=read(target);
    const changed=injectOnce(original,boot,(_,brand)=>"window."+brand+"_SEARCH_INDEX="+catalog+";",target);
    write(target,changed);
  }
  write(f("search-index.json"),JSON.stringify(records,null,2)+"\n");
  for (const k of ["path","href"]) assert.equal(new Set(records.map(r=>r[k])).size,records.length,k);
  assert(records.every(r=>fs.existsSync(f(r.href)) && fs.existsSync(f(r.familyHref))),"missing article");
  return {count:all.length,sections:shelves.length,backlinks:inbound.size,
    table_senses:all.reduce((x,n)=>x+n.tables.length,0),
    case_links:all.reduce((x,n)=>x+n.examples.length,0),
    references:new Set(all.flatMap(n=>n.sources.map(s=>s.url))).size,
    sense_destinations:records.reduce((n,r)=>n+(r.senses?.length||0),0),
    indexed_records:records.length,ownership_groups:new Set(records.map(r=>r.familyKey)).size,
    indexed_domains:new Set(records.map(r=>r.domain).filter(Boolean)).size,
    sources:manifest};
}

if (require.main===module) {
  const [output,proof]=process.argv.slice(2);
  assert(output && proof,"Usage: node tools/render_lexicon_readings.js <site> <proof file>");
  console.log(JSON.stringify(render(path.resolve(output),path.resolve(proof))));
}
module.exports={senseIndex,parse,collect,publication,toRecord,article,contents,render,inline,sameSense};
