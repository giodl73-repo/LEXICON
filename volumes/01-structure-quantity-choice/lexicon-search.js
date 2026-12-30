// Lexicon local search. Build one inverted index per immutable edition.
// Ranking uses public prose and heading text only. Ownership is a separate grouping step.
(function (root) {
  "use strict";

  const STOP = new Set(("a an and any are as at be been being by can cant could did do does dont for from " +
    "had has have having he her here him his how i im if in into is isnt it its me my no not of on or our she should " +
    "so some that the their them there these they this those to was we were what whats when where which " +
    "who why will with wont would you your").split(" "));
  // When other words give us a topic, these express a request rather than that topic.
  // Keep them for direct lookups and retain the full original phrase for exact matching.
  const REQUEST = new Set(("about actually between called compare compared comparing comparison difference " +
    "differences different distinguish exactly explain example examples help know mean meaning means meant " +
    "really relation same tell term versus vs way ways").split(" "));
  const cache = new WeakMap();
  const normalize = s => String(s || "").normalize("NFKD").replace(/\p{M}/gu,"").toLowerCase();
  const words = s => normalize(s).replace(/['’]s\b/gu,"").replace(/['’]/gu,"").match(/[\p{L}\p{N}]+/gu) || [];

  function stem(w) {
    if (w.length < 4 || !/^[a-z]+$/.test(w)) return w;
    if (w.length > 5 && w.endsWith("ies")) return w.slice(0,-3)+"y";
    if (w.length > 5 && /(?:sses|ches|shes|xes|zes)$/.test(w)) return w.slice(0,-2);
    if (w.endsWith("s") && !/(?:ss|is|us|ics|ous|ess)$/.test(w)) return w.slice(0,-1);
    return w;
  }
  const unique = a => [...new Set(a)];

  function analyze(text) {
    const all = words(text);
    const plain = all.filter(t=>!STOP.has(t));
    // "Mean" is often a noun. Drop it as a request only when the
    // surrounding words actually form a question about meaning.
    const askMeaning=/\b(?:what|whats|how) (?:do|did|does|would|could|can)\b.*\bmean(?:s)?(?: by\b.*)?$/.test(all.join(" "));
    const subjects = plain.filter(t=>t==="mean" ? !askMeaning : !REQUEST.has(t));
    const tokens = subjects.length ? subjects : plain.length ? plain : all;
    const original = new Map();
    for (const t of tokens) if (!original.has(stem(t))) original.set(stem(t), t);
    const labels=new Map();
    const raw=String(text || "").replace(/['’]s\b/giu,"").replace(/['’]/gu,"");
    for(const word of raw.match(/[\p{L}\p{M}\p{N}]+/gu) || []){
      const key=stem(normalize(word));
      if (original.has(key) && !labels.has(key)) labels.set(key,word);
    }
    for(const [key,word] of original) if(!labels.has(key)) labels.set(key,word);
    return {phrase:all.join(" "), original, labels, terms:[...original.keys()]};
  }

  function indexFor(records) {
    if (cache.has(records)) return cache.get(records);
    const postings = new Map(), titles = new Map(), headingsByName = new Map(), originals = new Map();
    let total = 0;
    const docs = records.map((r, i)=>{
      const title = words(r.title).join(" ");
      if (!titles.has(title)) titles.set(title, []);
      titles.get(title).push(i);
      for (const heading of (r.headings || [])) {
        const name=words(heading).join(" ");
        if (!headingsByName.has(name)) headingsByName.set(name,[]);
        headingsByName.get(name).push(i);
      }
      const summary = words(r.summary);
      const headings = words((r.headings || []).join(" "));
      const senses = words((r.senses || []).map(s=>s[0]).join(" "));
      const body = words(r.text);
      const length = Math.max(1, body.length);
      total += length;
      const fields = new Map();
      function add(w, field) {
        const t = stem(w);
        if (field && (!originals.has(t) || t===w)) originals.set(t,w);
        let set = fields.get(t);
        if (!set) {
          set = {i, count:0, flags:0};
          fields.set(t,set);
        }
        if (!field) set.count++;
        set.flags |= field;
      }
      for (const w of title.split(" ")) if (w) add(w, 4);
      for (const w of headings) add(w, 2);
      for (const w of summary) add(w, 1);
      for (const w of senses) add(w, 8);
      for (const w of body) add(w, 0);
      for (const [key, item] of fields) {
        if (!postings.has(key)) postings.set(key,[]);
        postings.get(key).push(item);
      }
      return {r, title, body:" "+body.join(" ")+" ", concepts:analyze(r.title).terms.join(" "),
              sections:(r.headings || []).map(t=>analyze(t).terms.join(" ")),
              topic:analyze(summary.slice(0,7).join(" ")).terms.join(" "), lead:summary.join(" "), length};
    });
    const index = {docs, postings, titles, headingsByName, originals, mean:total / Math.max(1,records.length)};
    cache.set(records,index);
    return index;
  }

  const byTitle = (a,b)=>a.r.title.localeCompare(b.r.title,"en") || a.r.path.localeCompare(b.r.path,"en");
  function lookup(records, query, kind, domain) {
    const spec = analyze(query);
    const ok = r => (!kind || kind===r.kind) && (!domain || domain===r.domain);
    if (!spec.terms.length) {
      // Punctuation by itself is not a request to return the whole collection.
      return {spec, hits: String(query || "").trim() ? [] : records.filter(ok)
        .map(r=>({r, matched:[], score:0})).sort(byTitle)};
    }
    const {docs, postings, titles, headingsByName, mean} = indexFor(records);
    const candidates = new Map();
    function hit(i) {
      let h = candidates.get(i);
      if (!h) {
        h = {i, r:docs[i].r, matched:[], front:[], score:0, prominent:0};
        candidates.set(i,h);
      }
      return h;
    }
    for (const i of titles.get(spec.phrase) || []) if (ok(docs[i].r)) hit(i).exact = 2;
    for (const i of headingsByName.get(spec.phrase) || []) {
      if (ok(docs[i].r) && !hit(i).exact) hit(i).exact=1;
    }

    for (const term of spec.terms) {
      const matches = postings.get(term) || [];
      const weight = Math.log1p((docs.length - matches.length + 0.5) / (matches.length + 0.5));
      for (const p of matches) {
        const doc = docs[p.i];
        if (!ok(doc.r)) continue;
        const h = hit(p.i);
        const tf = p.count / (0.36 + 0.64 * doc.length / mean);
        const prominent = (p.flags&4 ? 3.3 : 0) + (p.flags&2 ? 1.9 : 0) + (p.flags&1 ? 1.25 : 0) +
          (p.flags&8 ? 0.9 : 0);
        h.score += weight * (prominent + 2.2 * tf / (tf + 1.2));
        h.matched.push(term);
        if (p.flags) { h.prominent++; h.front.push(term); }
      }
    }

    const hits = [...candidates.values()];
    const pairs=spec.terms.slice(1).map((word,i)=>
      " "+spec.original.get(spec.terms[i])+" "+spec.original.get(word)+" ");
    const phrase = " " + spec.phrase + " ";
    const longPhrase = spec.terms.length >= 2 && spec.phrase.split(" ").length >= 4;
    for (const h of hits) {
      const doc = docs[h.i];
      const coverage = h.matched.length / spec.terms.length;
      h.score *= 0.34 + 0.66 * coverage;
      // Two-word terms in a question may describe different objects. A page
      // that keeps each phrase together is stronger evidence than scattered words.
      for (const pair of pairs) {
        if ((" "+doc.title+" ").includes(pair) || (" "+doc.concepts+" ").includes(pair)) h.score+=6;
        else if ((" "+doc.lead+" ").includes(pair)) h.score+=3;
      }
      // Reward nearby terms in their original order, never an arbitrary substring of a token.
      // A reader may paste a whole question from the running text.
      // Count the actual sequence, including small words and word boundaries.
      if (longPhrase && coverage===1 && doc.body.includes(phrase)) h.score+=40;
      const ordered=spec.terms.join(" ");
      const starts=(" "+doc.concepts+" ").startsWith(" "+ordered+" ");
      const together=starts || (" "+doc.concepts+" ").includes(" "+ordered+" ");
      if (starts) h.score+=5;
      if (spec.terms.length>=2 && doc.sections.includes(ordered)) h.score+=16;
      // A short lookup is more likely to be the subject of a page when its
      // title and opening words both name the concept, in the same order.
      if (together && (" "+doc.topic+" ").includes(" "+ordered+" ")) h.score+=9;
      // A short definition at the start is a stronger signal than the
      // beginning of a longer compound noun. Keep unqualified senses visible.
      if (together && spec.terms.length===1) {
        const lead=doc.lead.split(" ",4);
        if (/^(?:a|an|the)$/.test(lead[0])) lead.shift();
        if (lead.length>1 && stem(lead[0])===ordered &&
            /^(?:is|are|has|have|means|refers|names|marks|measures|describes|denotes|identifies|expresses)$/.test(lead[1]))
          h.score+=6;
      }
      if (together && spec.terms.length<=2) h.score+=12;
      else if ((" "+doc.title+" ").includes(phrase)) h.score += 16;
      else if ((" "+doc.lead+" ").includes(phrase)) h.score += 5;
      if (spec.terms.length > 1) {
        if (together) h.score += 8;
        if (coverage===1) h.score += 5;
      }
      h.coverage = coverage;
    }
    hits.sort((a,b)=>(b.exact || 0)-(a.exact || 0) || b.score-a.score || byTitle(a,b));
    return {spec, hits};
  }

  function searchRecords(records, query, kind, domain) {
    return lookup(records,query,kind,domain).hits.map(h=>h.r);
  }

  function groupRecords(records) {
    const byKey = new Map();
    for (const r of records) {
      const key = r.familyKey || r.path;
      if (!byKey.has(key)) byKey.set(key, {key, kind:r.familyKind || "standalone",
        title:r.familyTitle || r.title, href:r.familyHref || r.href || "#"+r.anchor, records:[]});
      byKey.get(key).records.push(r);
    }
    return [...byKey.values()];
  }

  function pickSurprise(records, randomValue = Math.random()) {
    const pool = records.filter(r=>r.recordClass==="canonical-entry");
    const draw=typeof randomValue==="function" ? randomValue() : randomValue;
    return pool[Math.min(pool.length-1,Math.floor(draw*pool.length))] || null;
  }

  function excerpt(record, spec) {
    let best = record.summary || "", score = 0, route = null;
    const wanted=new Set(spec.terms);
    const overlap=s=>unique(words(s).map(stem)).reduce((n,t)=>n+Number(wanted.has(t)),0);
    const consider=(text,n,to)=>{
      if (n>score) { best=text;score=n;route=to || null; }
    };
    const reader=record.recordClass==="reader-record";
    if (!reader && !record.caseIds) consider(best,overlap(best));
    if (record.senses) {
      for (const [key,explanation] of record.senses) {
        const label=key.replace(/-/g," ");
        const count=overlap(label+" "+explanation);
        const emphasis=overlap(label)*0.5 + Number(spec.phrase===label)*2;
        if (count) consider(explanation,count+emphasis,
          {title:"Go to sense · "+label,href:record.href+"#lx-sense-"+key});
      }
    }
    for (const [i,text] of (record.passages || []).entries()) {
      const n=overlap(text);
      const id=record.caseIds && record.caseIds[i];
      const target=id ? {title:"Open this case",href:"atlas.html#"+id} :
        reader ? {title:"Read this passage",href:record.href+"#lx-passage-"+(i+1)} : null;
      consider(text,n + (id && words(text).join(" ")===spec.phrase ? 10 : 0),target);
    }
    // A view or a large Table may mention the subject only in running text.
    // Quote a bounded piece of its index, with omissions marked explicitly.
    if (!reader && !record.caseIds && score<wanted.size && record.text) {
      const chunks=record.text.split(/\s+/u);
      const width=44;
      const matched=[];
      for(let i=0;i<chunks.length;i++){
        const terms=words(chunks[i]).map(stem).filter(t=>wanted.has(t));
        if(terms.length) matched.push([i,terms]);
      }
      for(let i=0;i<matched.length && score<wanted.size;i++){
        const at=matched[i][0];
        const left=Math.max(0,Math.min(at-8,chunks.length-width));
        const right=Math.min(chunks.length,left+width);
        const n=overlap(chunks.slice(left,right).join(" "));
        if (n>score) consider((left?"… ":"")+chunks.slice(left,right).join(" ")+(right<chunks.length?" …":""),
          n,{title:"Open matching page",href:record.href});
      }
    }
    return {sample:best,route};
  }

  // Scope is calculated after applying the visitor's filters and before
  // truncating results. A lexical match says nothing about factual adequacy.
  function inspectTerms(spec,hits) {
    const info = new Map(spec.terms.map(t=>[t,{word:spec.labels.get(t),any:0,prominent:0}]));
    for(const h of hits){
      for(const t of h.matched) info.get(t).any++;
      for(const t of h.front || []) info.get(t).prominent++;
    }
    return [...info.values()];
  }
  function evidence(spec,h) {
    const missing=[],matched=[],mentions=[];
    for(const t of spec.terms) {
      const label=spec.labels.get(t);
      if (!h.matched.includes(t)) missing.push(label);
      else {
        matched.push(label);
        if (!h.front?.includes(t)) mentions.push(label);
      }
    }
    return {matched,missing,mentions,thin:!h.exact && !!matched.length &&
      (missing.length>0 || mentions.length===matched.length)};
  }

  // Suggestions are explicit second queries. An unknown term never counts as a hit.
  function suggestions(records, spec) {
    const {postings,originals}=indexFor(records);
    const near=(a,b)=>{
      if (Math.abs(a.length-b.length)>1) return false;
      if (a.length>b.length) [a,b]=[b,a];
      let i=0;
      while (i<a.length && a[i]===b[i]) i++;
      if (a.length!==b.length) return a.slice(i)===b.slice(i+1);
      return a.slice(i+1)===b.slice(i+1) ||
        (a[i]===b[i+1] && a[i+1]===b[i] && a.slice(i+2)===b.slice(i+2));
    };
    const candidates=[];
    for (const t of spec.terms) {
      if (postings.has(t) || t.length<5 || t.length>30 || !/^[a-z]+$/.test(t)) continue;
      for (const [w,p] of postings) {
        if (!near(t,w) || !p.some(m=>m.flags)) continue;
        const query=spec.terms.map(key=>key===t?originals.get(w):spec.original.get(key)).join(" ");
        candidates.push([p.length,query]);
      }
      if (candidates.length) break;
    }
    return candidates.sort((a,b)=>b[0]-a[0] || a[1].localeCompare(b[1],"en")).slice(0,3).map(c=>c[1]);
  }

  function initialize(records, doc) {
    const select = name=>doc.getElementById("proof-search-"+name);
    const input = select("query"), kind = select("kind"), domain = select("domain");
    const view = select("view"), status = select("status"), results = select("results");
    if (!input && !results) return;
    if (!input || !kind || !domain || !view || !status || !results) {
      if (status) status.textContent="Search could not start. Browse the Tables and Reader links on this page.";
      throw new Error("Incomplete Lexicon search form");
    }
    const element = (name, cls, text)=>{
      const e=doc.createElement(name);
      if (cls) e.className=cls;
      if (text) e.textContent=text;
      return e;
    };
    const link = (href, text, cls)=>{
      const a=element("a",cls,text);
      a.setAttribute("href",href);
      return a;
    };
    for (const key of ["domain","kind"]) {
      const selectNode = key==="domain"?domain:kind;
      for (const name of unique(records.map(r=>r[key]).filter(Boolean)).sort()) {
        const option=element("option","",name[0].toUpperCase()+name.slice(1));
        option.value=name;
        selectNode.append(option);
      }
    }
    const loc = root.location;
    let requireAll=false;
    function restore() {
      const params=new URLSearchParams(loc.search);
      input.value=params.get("q") || "";
      requireAll=params.get("match")==="all";
      for (const [key,node] of [["kind",kind],["domain",domain],["view",view]]) {
        const value=params.get(key);
        node.value=[...node.options].some(o=>o.value===value)?value:node.options[0].value;
      }
    }
    function setQuery() {
      const url=new URL(loc.href);
      for (const [param,value] of [["q",input.value.trim()],["kind",kind.value],["domain",domain.value],
                                   ["view",view.value==="records"?"records":""],["match",requireAll?"all":""]]) {
        if (value) url.searchParams.set(param,value);
        else url.searchParams.delete(param);
      }
      if (url.href!==loc.href) {
        // Some browsers prohibit query rewrites on file URLs. Rendering remains available.
        try { root.history.replaceState(null,"",url.href); }
        catch (e) { if (e.name!=="SecurityError") throw e; }
      }
    }

    const notice=element("div","lx-match-note");
    notice.hidden=true;
    status.after(notice);
    const kinds={canonical:"Owning Table",guide:"Factor Guide",reader:"Lexicon Reader",curated:"Curated record"};
    const currentFilters=()=>kind.value || domain.value;
    function explain(spec,hits,available) {
      const top=hits[0];
      notice.replaceChildren();
      notice.hidden=true;
      if (!input.value.trim()) return;
      if (input.scrollWidth>input.clientWidth+6) {
        notice.hidden=false;
        notice.append(element("p","lx-full-question",input.value.trim()));
      }
      const label=t=>spec.labels.get(t);
      const missing=spec.terms.filter(t=>!top || !top.matched.includes(t));
      const terms=inspectTerms(spec,available);
      const absent=terms.filter(x=>!x.any).map(x=>x.word);
      const show=list=>list.slice(0,7).join(", ")+(list.length>7?" and "+(list.length-7)+" more":"");
      let text="";
      if (!available.length) {
        text="No matching words here. Try the main terms individually or check the spelling.";
      } else if (!top && !absent.length) {
        text="No single record contains all the terms. Try one term or include partial matches.";
      } else if (!top?.exact && absent.length) {
        text="No indexed match "+(currentFilters()?"in this selection ":"")+"for "+show(absent)+
          (top?". The results cover other words in the question.":".");
      } else if (!top.exact && missing.length) {
        text=hits.some(h=>h.coverage===1) ?
          "The first result misses "+show(missing.map(label))+". Choose all terms to narrow the list." :
          "The terms occur on separate pages. No single record contains them all.";
      } else if (!top.exact && !top.prominent) {
        text="These words appear only in the running text of the first result. Check the passage for the intended meaning.";
      }
      if (text) {notice.hidden=false;notice.append(element("p","lx-caution",text));}
      if (spec.terms.length>1 && (requireAll || available.some(h=>h.coverage<1))) {
        notice.hidden=false;
        const together=available.filter(h=>h.coverage===1).length;
        const bar=element("div","lx-windows lx-limit");
        bar.append(element("span","",together.toLocaleString("en")+" of "+available.length.toLocaleString("en")+
          " records contain all "+spec.terms.length+" terms"));
        if (requireAll || together) {
          const button=element("button","lx-term",requireAll?"Include partial matches":"Require all terms");
          button.type="button";
          button.addEventListener("click",()=>{
            requireAll=!requireAll;
            render();
            (notice.querySelector(".lx-limit button") || input).focus();
          });
          bar.append(button);
        }
        notice.append(bar);
      }
      if (currentFilters()) {
        notice.hidden=false;
        const clear=element("button","lx-bare","Search all sections");
        clear.type="button";
        clear.addEventListener("click",()=>{kind.value="";domain.value="";render();input.focus();});
        notice.append(clear);
      }
      const options=(title,items,click)=>{
        if (!items.length) return;
        notice.hidden=false;
        const box=element("div","lx-windows");
        box.append(element("span","",title));
        for (const label of items) {
          const btn=element("button","lx-term",label);
          btn.type="button";
          btn.addEventListener("click",()=>{
            click(label);
            input.dispatchEvent(new Event("input",{bubbles:true}));
            input.focus();
          });
          box.append(btn);
        }
        notice.append(box);
      };
      if (absent.length && spec.terms.length<=12) {
        options("Possible spelling", suggestions(records,spec), value=>{input.value=value;});
      }
      if (!domain.value && spec.terms.length<=3) {
        const domains=unique(hits.filter(h=>h.prominent && h.coverage===1)
          .map(h=>h.r.domain).filter(Boolean)).slice(0,6);
        if (domains.length>1) options("Narrow by subject",domains,value=>{domain.value=value;});
      }
      if (spec.terms.length>1 && spec.terms.length<=9) {
        options("Search one term",spec.terms.map(label),value=>{input.value=value;});
      }
      if (terms.length) {
        notice.hidden=false;
        const disclosure=element("details","lx-evidence");
        disclosure.append(element("summary","","How these words matched"));
        disclosure.append(element("p","","Counts cover records in this selection before grouping. " +
          "Search favors names, headings and nearby terms. It folds accents and common plurals. " +
          "Check the page for the meaning and for any exceptions."));
        const list=element("ul");
        for (const t of terms) {
          const item=element("li");
          item.append(element("strong","",t.word),doc.createTextNode(" · "+t.any+" total · "+t.prominent+
            " in a title, heading, summary or sense name"));
          list.append(item);
        }
        disclosure.append(list);
        notice.append(disclosure);
      }
    }

    function render() {
      const q=input.value.trim(), isFlat=view.value==="records";
      if (requireAll && analyze(q).terms.length<2) requireAll=false;
      setQuery();
      results.replaceChildren();
      results.dataset.resultView=view.value;
      if (!q && !currentFilters()) {
        status.textContent=records.length.toLocaleString("en")+" records available. Enter a question, a term or a filter.";
        notice.hidden=true;
        return;
      }
      const {spec,hits:available}=lookup(records,q,kind.value,domain.value);
      const hits=requireAll ? available.filter(h=>h.coverage===1) : available;
      const slice=hits.slice(0,20);
      const info=new Map(slice.map(h=>[h.r,h]));
      const groups=isFlat?slice.map(h=>({title:h.r.title, kind:h.r.kind,href:h.r.href,records:[h.r]})):
        groupRecords(slice.map(h=>h.r));
      const plural=(n,s)=>n+" "+s+(n===1?"":"s");
      status.textContent=plural(hits.length,"matching record")+
        (isFlat?(hits.length>20?". Showing the first 20.":"."):
        ". "+plural(groups.length,"group")+" in "+(hits.length>20?"the first 20 records.":"these results."));
      explain(spec,hits,available);
      for (const group of groups) {
        const r=group.records[0], h=info.get(r);
        const row=element("li",isFlat?"proof-search__result lx-flat":"proof-search__family");
        if (isFlat) row.dataset.resultPath=r.path;
        else {row.dataset.familyKey=group.key;row.dataset.familyKind=group.kind;}
        const header=element("div",isFlat?"lx-result-head":"proof-search__family-heading");
        const label=[kinds[group.kind] || group.kind,r.domain].filter(Boolean).join(" · ");
        const e=evidence(spec,h);
        const count=h.exact===2?"Exact title":h.exact===1?"Exact heading":
          spec.terms.length?h.matched.length+" of "+plural(spec.terms.length,"term"):"";
        if (e.thin) row.classList.add("lx-thin");
        header.append(element("span","",label),link(group.href,group.title),element("small","",count));
        row.append(header);
        const quotation=element("p","proof-search__summary lx-answer");
        const {sample,route}=excerpt(r,spec);
        const matched=new Set(h.matched);
        for (const piece of sample.split(/([\p{L}\p{M}\p{N}]+)/u)) {
          if (matched.has(stem(normalize(piece)))) quotation.append(element("mark","",piece));
          else quotation.append(doc.createTextNode(piece));
        }
        const shown=element("div","lx-extract");
        shown.append(quotation);
        if (e.missing.length) {
          shown.append(element("p","lx-absent","Missing here · "+e.missing.join(" · ")));
        } else if (!h.exact && e.mentions.length && e.matched.length===e.mentions.length) {
          shown.append(element("p","lx-absent","Mention in the text only"));
        } else if (e.matched.length) {
          shown.append(element("p","lx-found","Matched · "+e.matched.join(" · ")));
        }
        if (r.path!==group.key && !isFlat) {
          shown.prepend(link(r.href,"Matching view · "+r.title,"lx-view"));
        }
        if (route || (r.related && r.related.length)) {
          const trail=element("div","lx-takeaway");
          for (const jump of [route,...(r.related || [])].filter(Boolean).slice(0,3)) {
            const a=link(jump.href,jump.title);
            a.setAttribute("aria-label",jump.title+" · "+r.title);
            trail.append(a);
          }
          shown.append(trail);
        }
        row.append(shown);
        if (group.records.length>1) {
          const more=element("details","lx-related");
          more.append(element("summary","",plural(group.records.length,"matching page")));
          const list=element("ol","proof-search__family-members");
          for (const rec of group.records) {
            const li=element("li","proof-search__result");
            li.dataset.resultPath=rec.path;
            li.append(link(rec.href,rec.title),element("span","proof-search__meta",rec.kind));
            list.append(li);
          }
          more.append(list);row.append(more);
        }
        results.append(row);
      }
    }
    for (const a of doc.querySelectorAll("[data-surprise-entry]")) {
      const r=pickSurprise(records);
      if (r) a.setAttribute("href",r.href);
    }
    restore();
    input.addEventListener("input",()=>{requireAll=false;render();});
    for (const node of [kind,domain,view]) node.addEventListener("change",render);
    root.addEventListener("popstate",()=>{
      restore();
      render();
    });
    render();
  }

  const api={normalize,searchRecords,groupRecords,pickSurprise,lookup,analyze,excerpt,suggestions,evidence,inspectTerms};
  if (typeof module!=="undefined" && module.exports) module.exports=api;
  if (root) root.LexiconSearchFamilies=api;
  if (root && root.document && root.LEXICON_SEARCH_INDEX) initialize(root.LEXICON_SEARCH_INDEX,root.document);
})(typeof window!=="undefined"?window:null);
