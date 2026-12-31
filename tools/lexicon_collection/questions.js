"use strict";
(() => {
  const data = window.LEXICON_COMPARISON;
  const $ = id => document.getElementById(id);
  const el = (name, label, cls) => {
    const tag = document.createElement(name);
    if (label !== undefined) tag.textContent = label;
    if (cls) tag.className = cls;
    return tag;
  };
  const link = (href, label, cls) => {
    const a = el("a", label, cls);
    a.href = href;
    a.rel = "noreferrer";
    return a;
  };
  const labels = {miss:"Miss", partial:"Partial", direct:"Direct"};
  const methods = {previous:"Previous · sim-81", combined:"Wave 5 · sim-82",
    ranking:"Ranking only", material:"Material only", bm25:"BM25"};
  const index = grade => ["miss", "partial", "direct"].indexOf(grade);
  const mark = grade => el("span", labels[grade], "outcome " + grade);
  const fold = s => s.normalize("NFKD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();
  const fields = ["sample","method","budget","find","community","grade","change","work"];
  const defaults = {sample:"fourth", method:"combined", budget:"title", community:"all",
    grade:"all", change:"all", work:"all", find:""};
  let visible = [], selected = 0, method, budget, sample;
  const outcome = (q,m) => q.results[m][budget].grade;
  const compact = group => group === "original" ? 1 : group === "fresh" ? 2 : group === "third" ? 3 : 4;

  function updateURL() {
    const url = new URL(location.href);
    url.search = "";
    for (const key of fields) {
      if ($(key).value !== defaults[key]) url.searchParams.set(key, $(key).value);
    }
    if (selected) url.searchParams.set("n", selected);
    history.replaceState(null, "", url.href);
  }

  function chart(m) {
    const counts = data.samples[sample].totals[m][budget];
    const section = el("section");
    section.append(el("h2", methods[m]));
    const strip = el("div", undefined, "strip"), summary = el("p");
    strip.setAttribute("aria-hidden", "true");
    for (const key of ["direct","partial","miss"]) {
      const part = el("span", "", key);
      part.style.width = counts[key] + "%";
      strip.append(part);
      const stat = el("span");
      stat.append(el("b", counts[key] + " "), labels[key].toLowerCase());
      summary.append(stat);
    }
    section.append(strip,summary);
    return section;
  }

  const attemptsFor = b => b === "both" ? [0,1] : b === "retry" ? [1] : [0];
  const listFor = (q,m,i) => q.routes[m][i].slice(0,budget === "first" ? 1 : 5);

  function card(q, m) {
    const site = ["previous","ranking"].includes(m) ? "previous" : "lexicon";
    const panel = el("section", undefined, "card");
    const win = q.results[m][budget];
    const top = el("div", undefined, "card-title");
    top.append(el("h3", methods[m]), mark(win.grade));
    panel.append(top);
    for (const i of attemptsFor(budget)) {
      const label = i ? "Short retry" : "Full question";
      const query = i ? q.retry : q.question;
      const list = listFor(q,m,i);
      const heading = el("p",undefined,"attempt");
      if (m === "combined" || m === "previous") {
        const a = link(site + "/index.html?q=" + encodeURIComponent(query) + "#search", label + " ↗");
        a.title="Replay this search in " + methods[m];
        heading.append(a);
      } else heading.textContent = label;
      panel.append(heading);
      if (list.length === 0) panel.append(el("p","No result groups.","fine"));
      const ul = el("ol",undefined,"destinations");
      list.forEach((id,j) => {
        const page = data.pages[id];
        const evidence = q.passages.find(p => p.page === id);
        const item = el("li");
        item.append(link(site + "/" + page.href, page.title));
        if (evidence) {
          const detail = el("details");
          const winning = win.rank === j+1 && win.via === (i?"retry":"title");
          detail.open = winning;
          const sum = el("summary",labels[evidence.grade] + " · passage",evidence.grade);
          detail.append(sum, el("blockquote",evidence.anchor),el("p",evidence.reason,"reason"));
          item.append(detail);
        }
        ul.append(item);
      });
      panel.append(ul);
    }
    return panel;
  }

  function choose(n, focus=false) {
    selected = n;
    const i = visible.findIndex(q => q.n === n);
    const q = visible[i];
    const detail = $("answer");
    detail.replaceChildren();
    $("back").disabled = i <= 0;
    $("next").disabled = i < 0 || i >= visible.length - 1;
    $("counter").textContent = q ? "Set " + compact(sample) + "  /  Question " + String(q.n).padStart(3, "0") : "No matching questions";
    for (const btn of $("questions").children) {
      const here = Number(btn.dataset.n) === n;
      if (here) {
        btn.setAttribute("aria-current","true");
        const frame = $("questions"), bounds = frame.getBoundingClientRect(), row = btn.getBoundingClientRect();
        if (row.bottom > bounds.bottom || row.top < bounds.top) frame.scrollTop += row.top - bounds.top;
      } else btn.removeAttribute("aria-current");
    }
    updateURL();
    if (!q) {
      detail.append(el("p","Try clearing one of the filters."));
      return;
    }
    detail.append(el("h2",q.question));
    const byline = el("p",undefined,"fine");
    byline.append(link(q.source,data.communities[q.community] + " ↗")," · ",link(q.profile,q.author),
      " · ",link(q.license_url,q.license)," · ",q.kind);
    const target = el("div",undefined,"target");
    const retry = el("p");
    retry.append(el("strong","Short retry  "), el("q",q.retry));
    target.append(el("h3","What a page had to supply"),el("p",q.requirement),retry);
    const cards = el("div",undefined,"pair");
    cards.append(card(q,"previous"),card(q,method));
    detail.append(byline,target,cards);
    if (sample === "fourth") {
      detail.append(el("h3","Editorial judgment across the pooled pages"),
        el("p",q.assessment), el("p",q.screened + " pages screened across all methods and both attempts. Only a page inside the chosen budget counts above.","fine"));
      const box = el("section",undefined,"followup");
      box.append(el("p","After scoring · " + data.work[q.priority],"tag"),el("p",q.next));
      const shown = new Set(attemptsFor(budget).flatMap(i=>listFor(q,"combined",i)));
      const extras = q.leads.filter(item => !shown.has(item.page));
      if (extras.length) {
        box.append(el("h3","Other passages in Wave 5"));
        box.append(el("p","Outside the selected budget for sim-82. These links keep the original grades. Ranks refer to the complete lists for the new edition.","fine"));
      }
      for (const item of extras) {
        const page = data.pages[item.page], line = el("p");
        line.append(link("lexicon/" + page.href, page.title), " · " + labels[item.grade].toLowerCase());
        const [a, b] = item.positions;
        box.append(line,el("p","Title " + (a || "unlisted") + " · Retry " + (b || "unlisted"),"fine"),
          el("blockquote", item.anchor),el("p",item.reason,"reason"));
      }
      detail.append(box);
    } else {
      detail.append(el("p","This was a development question for Wave 5. The earlier judgments remain in force on shared pages. New evidence is shown alongside the results above.","fine"));
    }
    if (focus) {
      $("detail").focus({preventScroll:true});
      if (window.innerWidth<=900 || $("detail").getBoundingClientRect().top<0) $("detail").scrollIntoView({block:"start"});
    }
  }

  function refresh(n=selected) {
    sample = $("sample").value;
    $("workFilter").hidden = sample !== "fourth";
    if (sample !== "fourth") $("work").value = "all";
    method = $("method").value;
    budget = $("budget").value;
    $("purpose").textContent = sample === "fourth" ? "Held out until the edition was frozen." : "Development questions used in editing.";
    $("rule").textContent = budget === "both" ? "Best single page in either attempt. Partial answers cannot be added." : "One page must meet the answer requirement by itself.";
    $("overall").replaceChildren(chart("previous"),chart(method));
    const term = fold($("find").value);
    const wanted = key => $(key).value;
    const allow = (key, x) => wanted(key)==="all" || wanted(key)===x;
    visible = data.samples[sample].rows.filter(q=>{
      const before = outcome(q,"previous"), after = outcome(q,method);
      return allow("community",q.community) && allow("grade",after) && allow("work",q.priority) &&
        allow("change",after===before?"same":index(after)>index(before)?"up":"down") &&
        (!term || q.n===Number(term) || fold([q.question,q.requirement,q.retry,q.next,q.assessment,data.communities[q.community]].join(" ")).includes(term));
    });
    $("found").textContent=visible.length + " of 100";
    $("questions").replaceChildren(...visible.map(q=>{
      const btn = el("button");
      btn.type = "button";
      btn.dataset.n = q.n;
      const meta = el("span",undefined,"row-meta");
      meta.append(String(q.n).padStart(3,"0")+" · "+data.communities[q.community],mark(outcome(q,method)));
      btn.append(meta,el("span",q.question));
      btn.addEventListener("click",()=>choose(q.n,true));
      return btn;
    }));
    choose(visible.find(q=>q.n===n)?.n || visible[0]?.n || 0);
  }
  for (const [site,title] of Object.entries(data.communities)) $("community").add(new Option(title,site));
  const steps = {review:"Check judgment", route:"Improve route", extend:"Extend answer",
    document:"Find sources", commission:"Write example"};
  for (const [key,label] of Object.entries(steps)) {
    const count=data.samples.fourth.rows.filter(q=>q.priority===key).length;
    $("work").add(new Option(label + " · " + count,key));
  }
  const params = new URLSearchParams(location.search);
  for (const name of fields) {
    const box = $(name);
    const val = params.get(name);
    if (val && (name==="find" || Array.from(box.options).some(o=>o.value===val))) box.value = val;
    else box.value = defaults[name];
    box.addEventListener(name==="find" ? "input" : "change",()=>refresh(name==="sample"?0:selected));
  }
  $("reset").addEventListener("click",()=>{
    for (const key of ["find","community","grade","change","work"]) $(key).value=defaults[key];
    refresh();
  });
  for (const [name,offset] of [["back",-1],["next",1]]) {
    $(name).addEventListener("click",()=>{
      const row = visible[visible.findIndex(q=>q.n===selected)+offset];
      if (row) choose(row.n,true);
    });
  }
  $("controls").hidden = false;
  refresh(Number(params.get("n")));
  if (location.hash==="#detail") $("detail").scrollIntoView({block:"start"});
})();
