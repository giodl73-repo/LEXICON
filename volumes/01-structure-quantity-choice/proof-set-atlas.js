"use strict";

(() => {
  const query = document.getElementById("at-query");
  const count = document.getElementById("at-count");
  const scope = document.getElementById("at-scope");
  const directory = document.getElementById("at-browser");
  const nav = document.getElementById("at-links");
  const mobile = matchMedia("(max-width: 52rem)");
  const cases = Array.from(document.querySelectorAll(".at-case"));
  const links = Array.from(nav.querySelectorAll("a[data-case]"));
  const byId = new Map(cases.map(c => [c.id, c]));
  const normalize = raw => raw.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ").trim();
  const terms = links.map(a => normalize(a.textContent + " " + a.dataset.search));
  let current;
  let mode = "compare";

  function displayMode(next) {
    mode = next;
    current.classList.toggle("at-initial", mode === "initial");
    current.querySelectorAll("[data-mode]").forEach(button => {
      button.setAttribute("aria-pressed", String(button.dataset.mode === mode));
    });
    if (mode === "initial") current.querySelectorAll(".at-trace").forEach(d => { d.open = false; });
  }

  function displayCase(initial) {
    const requested = location.hash.slice(1);
    if (requested === "main-content" && current) return;
    current = byId.get(requested) || cases[0];
    cases.forEach(c => { c.hidden = c !== current; });
    links.forEach(a => {
      if (a.dataset.case === current.id) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    displayMode(mode);
    document.title = current.querySelector("h2").textContent + " · Lexicon Atlas";
    if (mobile.matches) directory.open = false;
    if (!initial) current.focus({ preventScroll: true });
    const activeLink = nav.querySelector("[aria-current]");
    if (!mobile.matches && !activeLink.hidden) {
      const delta = activeLink.getBoundingClientRect().top - nav.getBoundingClientRect().top;
      if (delta < 0 || delta > nav.clientHeight - activeLink.clientHeight) {
        nav.scrollTop += delta - nav.clientHeight / 3;
      }
    }
    window.scrollTo(0, 0);
  }

  function filter() {
    const words = normalize(query.value).split(" ").filter(Boolean);
    links.forEach((a, i) => {
      const matches = !scope.value || a.dataset.wave === scope.value || a.dataset.topic === scope.value ||
        (scope.value === "transfer" && a.dataset.transfer === "true");
      a.hidden = !matches || !words.every(word => terms[i].includes(word));
    });
    nav.querySelectorAll(".at-group, .at-topic").forEach(group => {
      group.hidden = !group.querySelector("a:not([hidden])");
    });
    const total = links.filter(a => !a.hidden).length;
    count.textContent = total ? `${total} ${total === 1 ? "case" : "cases"}` : "No matching cases";
    nav.scrollTop = 0;
  }

  scope.addEventListener("change", filter);
  query.addEventListener("input", filter);
  query.addEventListener("keydown", e => {
    if (e.key === "Enter") nav.querySelector("a:not([hidden])")?.click();
  });
  document.getElementById("at-reset").addEventListener("click", () => {
    query.value = "";
    scope.value = "";
    filter();
    query.focus();
  });
  document.addEventListener("click", e => {
    const button = e.target.closest("button");
    if (button?.dataset.mode) displayMode(button.dataset.mode);
    if (button?.hasAttribute("data-reveal")) {
      displayMode("compare");
      current.querySelector('[data-mode="compare"]').focus();
    }
    if (button?.dataset.save) {
      const text = button.closest("details").querySelector("pre").textContent;
      const link = document.createElement("a");
      link.href = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }));
      link.download = button.dataset.save + ".lexicon-query";
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    }
    const selected = e.target.closest("a[data-case]");
    if (selected?.dataset.case === current.id && location.hash === selected.hash) displayCase(false);
  });
  window.addEventListener("hashchange", () => displayCase(false));
  mobile.addEventListener("change", () => { directory.open = !mobile.matches; });
  document.documentElement.classList.add("at-ready");
  const initialScope = new URLSearchParams(location.search).get("scope");
  if ([...scope.options].some(option => option.value === initialScope)) {
    scope.value = initialScope;
    filter();
    if (!byId.has(location.hash.slice(1))) {
      const first = links.find(a => !a.hidden);
      if (first) history.replaceState(null, "", first.hash);
    }
  }
  displayCase(true);
  // A file opened with a fragment may receive a second browser anchor scroll.
  window.addEventListener("load", () => window.scrollTo(0, 0), { once: true });
})();
