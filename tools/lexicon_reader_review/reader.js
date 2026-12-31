"use strict";
(() => {
  const D=window.LEXICON_REVIEW;
  const el=id=>document.getElementById(id);
  const book={before:"sim-79",site:"sim-80",lexicon:"sim-81"};
  const esc=value=>String(value).replace(/[&<>"']/g, ch=>(
    {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  const classes=["miss","partial","direct"];
  const resultName={miss:"Miss",partial:"Partial",direct:"Direct"};
  const concerns={"retain":"Keep the direct answer","improve retrieval":"Improve retrieval",
    "complete explanation":"Complete the explanation","investigate coverage":"Investigate coverage"};
  const hint="Choose a mark to see the evidence. Use the arrow keys to move.";
  const queryLabels={first:"First result",title:"First five",retry:"Short query",both:"Both searches"};
  const budgetNote={
    first:"Only the first group returned for the full title.",
    title:"Up to five groups returned for the full title.",
    retry:"Up to five groups for the shorter query alone.",
    both:"The strongest single page over the two searches, up to five groups apiece."
  };
  const url=(href,label,external=false)=>'<a href="'+esc(href)+'"'+
    (external?' target="_blank" rel="noreferrer"':'')+'>'+esc(label)+'</a>';
  const pad=n=>String(n).padStart(2,"0");
  const badge=g=>'<span class="badge '+g+'">'+resultName[g]+'</span>';
  let method="combined",budget="title",chosen=53,work="",visible=[];
  let cohort,tag,methods,names,stats,tasks,rows;

  function setup(){
    [tag,cohort]=el("set").value.split("/");
    const round=D.rounds[tag],set=round.sets[cohort];
    methods=round.methods;
    tasks=D.tasks[cohort];
    stats=set.summary;
    rows=set.rows;
    names={base:"sim-79 · baseline",previous:book[methods.previous[1]]+" · previous",
      ranking:"New search alone",readings:"New material alone",combined:tag+" · revised",bm25:"BM25 baseline"};
  }

  // Match the offline scoring rule. Preserve title order when evidence is tied.
  function trials(){
    return budget==="both"?[0,1]:[Number(budget==="retry")];
  }
  function destinations(row,m=method){
    return trials().map(i=>row.runs[m][i].slice(0,budget==="first"?1:5));
  }
  function best(row,m=method){
    let hit={grade:"miss"};
    for(const p of destinations(row,m).flat()){
      const item=row.passages.find(v=>v.page===p);
      if(item && classes.indexOf(item.grade)>classes.indexOf(hit.grade)) hit=item;
    }
    return hit;
  }
  function reroute(q,focus=true){
    el("set").value="sim-81/third";
    method="combined";
    setBudget("title");
    setup();
    clearFilters();
    chosen=q;
    update();
    if(focus) goToTask();
  }

  function matrix(){
    const group=D.rounds["sim-81"].sets.third.rows;
    let out="";
    for(const [i,item] of group.entries()){
      const title=D.tasks.third[i].question;
      if(!(i%10))out+="<span>"+esc(D.areas[Math.floor(i/10)])+"</span>";
      const grade=best(item,"combined").grade;
      const label=pad(i+1)+" · "+resultName[grade]+" · "+title;
      out+='<a href="#questions" class="'+grade+'" data-q="'+(i+1)+'" aria-label="'+
        esc(label)+'" tabindex="'+(i===0?0:-1)+'"></a>';
    }
    const grid=el("matrix");
    grid.innerHTML=out;
    function describe(e){
      if(e.target.dataset.q) el("hover").textContent=e.target.getAttribute("aria-label");
    }
    grid.addEventListener("focusin",describe);
    grid.addEventListener("pointerover",describe);
    const reset=()=>{el("hover").textContent=hint;};
    grid.addEventListener("focusout",reset);
    grid.addEventListener("pointerleave",reset);
    grid.addEventListener("click",e=>{
      if(!e.target.dataset.q)return;
      e.preventDefault();
      reroute(Number(e.target.dataset.q));
    });
    grid.addEventListener("keydown",e=>{
      if(!e.target.dataset.q)return;
      const delta={ArrowLeft:-1,ArrowRight:1,ArrowUp:-10,ArrowDown:10,Home:-100,End:100}[e.key];
      if(!delta)return;
      e.preventDefault();
      const to=Math.max(1,Math.min(100,Number(e.target.dataset.q)+delta));
      const link=grid.querySelector('[data-q="'+to+'"]');
      e.target.tabIndex=-1;
      link.tabIndex=0;
      link.focus();
    });
  }

  function comparison(){
    const unseen=stats.exposure==="unseen";
    el("context").innerHTML="<strong>"+(unseen?"Unseen for this repair.":"Familiar development titles.")+
      "</strong> "+budgetNote[budget]+" Select a row to inspect its results below.";
    let out='<div class="table-row table-head" aria-hidden="true"><span>Edition or control</span>'+
      '<span></span><span>Direct</span><span>Partial</span><span>Miss</span><span>Wins / losses / ties</span></div>';
    for(const m of ["combined","previous","base","readings","ranking","bm25"]){
      if(!methods[m]) continue;
      const totals=stats.totals[m][budget];
      const delta=stats.vs_previous[m]?.[budget];
      const pair=delta?[delta.wins,delta.losses,delta.ties].join(" / "):"Reference";
      const detail=delta?delta.wins+" wins, "+delta.losses+" losses, "+delta.ties+" ties":"reference";
      const label=names[m]+", "+totals.direct+" direct, "+totals.partial+" partial, "+totals.miss+" misses, "+detail;
      out+='<button class="table-row" aria-label="'+label+'" aria-pressed="'+(method===m)+'" data-m="'+m+
        '"><span class="method">'+names[m]+'</span><span class="bar" aria-hidden="true">'+
        ["direct","partial","miss"].map(k=>'<i class="'+k+'" style="width:'+totals[k]+'%"></i>').join("")+
        '</span><span>'+totals.direct+'</span><span>'+totals.partial+'</span><span>'+totals.miss+
        '</span><span class="shift">'+pair+'</span></button>';
    }
    el("compare").innerHTML=out;
    const engines=methods[method];
    const focus=method==="bm25"?"BM25 on "+book[engines[1]]:book[engines[0]]+" search on "+book[engines[1]]+" material";
    const p=stats.vs_previous[method]?.[budget].transitions;
    const loss=p?" "+p.partial.miss+" partial → miss. "+p.miss.partial+" miss → partial.":"";
    el("delta").textContent=focus+". Wins and losses count direct answers gained or lost against "+
      book[methods.previous[1]]+" on these same questions. Ties include double misses."+loss;
    el("back").textContent=names[method]+" · "+queryLabels[budget]+" · Change ↑";
    el("work").innerHTML=cohort!=="third"?"":
      '<p class="small">Final 100 · Compare the revised title search with the wider review. Select a group to filter the questions.</p>'+
      '<div class="work-grid">'+Object.entries(concerns).map(([key,name])=>
        '<button data-work="'+key+'" aria-pressed="'+(work===key)+'"><strong>'+stats.diagnosis[key].length+
        "</strong>"+name+" ↓</button>").join("")+"</div>";
  }

  function clearFilters(){
    el("find").value="";
    el("area").value="";
    el("grade").value="";
    work="";
  }
  function filter(){
    const needle=el("find").value.trim().toLowerCase().replace(/^#/,"");
    const area=el("area").value,grade=el("grade").value;
    visible=tasks.filter((q,i)=>{
      if(work && !stats.diagnosis[work].includes(q.n))return false;
      if(grade && best(rows[i]).grade!==grade)return false;
      if(area && area!==D.areas[Math.floor(i/10)])return false;
      if(/^\d+$/.test(needle))return Number(needle)===q.n;
      return [q.question,q.retry,q.kind,q.community,q.requirement,D.names[q.community]]
        .join(" ").toLowerCase().includes(needle);
    }).map(q=>q.n);
    if(!visible.includes(chosen))chosen=visible[0];
    const n=visible.length;
    el("found").textContent=n+(n===1?" question":" questions")+(work?" · "+concerns[work]:"");
    el("list").innerHTML=visible.map(id=>{
      const q=tasks[id-1],g=best(rows[id-1]).grade;
      return '<button data-n="'+id+'"><span><i class="dot '+g+'"></i>'+pad(id)+" · "+
        esc(D.names[q.community])+" · "+resultName[g]+"</span>"+esc(q.question)+"</button>";
    }).join("");
    detail();
  }

  function passage(p,folder){
    const page=D.pages[p.page];
    return '<div class="evidence">'+url(folder+"/"+page.href,page.title,true)+
      '<blockquote>'+esc(p.anchor)+'</blockquote><p>'+esc(p.reason)+'</p></div>';
  }
  function attempt(row,attempt,which,q,folder){
    const label=which===1?"Short query":"Full title",input=which?q.retry:q.question;
    const real=methods[method][0]===folder;
    const link=real?url(folder+"/index.html?q="+encodeURIComponent(input)+"#search","Run in "+book[folder]+" ↗",true):
      "Control · recorded order";
    return '<div class="route"><div class="pager"><h4>'+label+'</h4><span class="small">'+link+'</span></div>'+
      (which?'<p class="small">“'+esc(input)+'”</p>':"")+
      (attempt.length?"<ol>"+attempt.map((p,i)=>{
        const found=row.passages.find(v=>v.page===p);
        return "<li><span>"+(i+1)+"</span>"+url(folder+"/"+D.pages[p].href,D.pages[p].title,true)+
          badge(found?.grade||"miss")+"</li>";
      }).join("")+"</ol>":"<p>No group returned.</p>")+"</div>";
  }
  function detail(){
    el("prev").disabled=!chosen || chosen===visible[0];
    el("next").disabled=!chosen || chosen===visible.at(-1);
    const pane=el("list");
    for(const node of pane.querySelectorAll("button")){
      const active=Number(node.dataset.n)===chosen;
      node.setAttribute("aria-current",String(active));
      if(active){
        const r=node.getBoundingClientRect(),box=pane.getBoundingClientRect();
        if(r.top<box.top || r.bottom>box.bottom)
          pane.scrollTop+=r.top-box.top - (box.height-r.height)/2;
      }
    }
    if(!chosen){
      el("detail").innerHTML="<h3>No matching questions</h3><p>Try a different title or reset the filters.</p>";
      return;
    }
    const row=rows[chosen-1],q=tasks[chosen-1],top=best(row);
    const params=new URLSearchParams({set:el("set").value,method,budget,n:chosen});
    const folder=methods[method][1],shown=destinations(row),others=row.passages.filter(p=>p.page!==top.page);
    const material=p=>D.pages[p.page].sites.includes(folder)?folder:methods.combined[1];
    const ranks=p=>{
      if(!D.pages[p.page].sites.includes(folder))return " · added in a later edition";
      const places=row.runs[method].map((list,i)=>{
        const pos=list.indexOf(p.page);
        return pos<0?"":(i===0?"title":"short query")+" #"+(pos+1);
      }).filter(Boolean);
      return places.length?" · "+places.join(" · "):" · absent from both result lists";
    };
    const description=cohort==="third"?"Editorial finding across the book":cohort==="fresh"?
      "Original assessment before the second repair":"Original assessment before either repair";
    const visibleHelp=top.grade==="miss"?
      '<p>No single page in this budget supplies a credited part of the answer.</p>'+
      (row.passages.some(p=>p.grade==="direct" && D.pages[p.page].sites.includes(folder))?
        '<p class="note"><strong>Retrieval gap.</strong> A direct answer was found elsewhere in this edition. See the evidence below.</p>':""):passage(top,folder);
    const source=url(q.source,"Original post ↗",true)+" · "+url(q.profile,q.author,true)+" · "+url(q.license_url,q.license,true);
    el("detail").innerHTML='<p class="kicker">'+pad(chosen)+" &nbsp;/&nbsp; "+esc(D.names[q.community])+" &nbsp;/&nbsp; "+
      esc(q.kind)+'</p><h3>'+esc(q.question)+'</h3><div class="small">'+source+'</div>'+
      '<div class="goal"><strong>What the reader needs</strong>'+esc(q.requirement)+'</div>'+
      '<div class="pager">'+badge(top.grade)+'<span class="small">'+names[method]+" · "+queryLabels[budget]+'</span></div>'+
      visibleHelp+'<p class="small"><strong>'+description+'.</strong> '+esc(row.assessment)+'</p>'+
      shown.map((ids,i)=>attempt(row,ids,trials()[i],q,folder)).join("")+
      (others.length?'<details'+(top.grade==="miss"?" open":"")+'><summary>Other reviewed evidence ('+others.length+')</summary>'+
        '<p class="small">This includes evidence from other methods and the wider book. Only the groups above count. Each link opens the named edition.</p>'+
        others.map(p=>'<p class="small">'+badge(p.grade)+" "+book[material(p)]+ranks(p)+(shown.flat().includes(p.page)?" · also returned":" · outside this budget")+
          '</p>'+passage(p,material(p))).join("")+'</details>':"")+
      '<div class="pager"><span class="small">Short query · '+esc(q.retry)+'</span>'+
      url("?"+params.toString()+"#detail","Link to this result")+"</div>";
  }
  function goToTask(){
    const target=el("detail");
    target.focus({preventScroll:true});
    target.scrollIntoView({block:"start"});
  }
  function update(){comparison();filter();}
  function setBudget(b){
    budget=b;
    document.querySelector('input[name=budget][value="'+b+'"]').checked=true;
  }
  el("area").innerHTML+=D.areas.map(area=>"<option>"+esc(area)+"</option>").join("");
  el("set").addEventListener("change",()=>{
    setup();
    method="combined";
    clearFilters();
    chosen=cohort==="third"?53:cohort==="fresh"?5:1;
    update();
  });
  el("budget").addEventListener("change",e=>{budget=e.target.value;work="";update();});
  el("compare").addEventListener("click",e=>{
    const button=e.target.closest("button[data-m]");
    if(!button)return;
    method=button.dataset.m;
    work="";
    update();
    el("compare").querySelector("button[aria-pressed=true]").focus({preventScroll:true});
  });
  el("work").addEventListener("click",e=>{
    const button=e.target.closest("[data-work]");
    if(!button)return;
    const target=work===button.dataset.work?"":button.dataset.work;
    clearFilters();
    method="combined";
    setBudget("title");
    work=target;
    chosen=undefined;
    update();
    el("questions").scrollIntoView({block:"start"});
    el("find").focus({preventScroll:true});
  });
  el("find").addEventListener("input",filter);
  for(const id of ["grade","area"])el(id).addEventListener("change",filter);
  el("reset").addEventListener("click",()=>{clearFilters();update();});
  el("list").addEventListener("click",e=>{
    const button=e.target.closest("button[data-n]");
    if(!button)return;
    chosen=Number(button.dataset.n);
    detail();
    if(window.matchMedia("(max-width:800px)").matches)goToTask();
  });
  for(const [id,delta] of [["next",1],["prev",-1]])el(id).addEventListener("click",()=>{
    chosen=visible[visible.indexOf(chosen)+delta];
    detail();
  });
  matrix();
  const link=new URLSearchParams(location.search);
  const options=[...el("set").options].map(o=>o.value);
  const n=Number(link.get("n"));
  if(options.includes(link.get("set")) && Number.isInteger(n) && n>=1 && n<=100){
    el("set").value=link.get("set");
    setup();
    clearFilters();
    chosen=n;
    method=Object.keys(methods).includes(link.get("method"))?link.get("method"):"combined";
    setBudget(Object.keys(queryLabels).includes(link.get("budget"))?link.get("budget"):"title");
    update();
    if(location.hash==="#detail")requestAnimationFrame(goToTask);
  }else reroute(53,false);
})();
