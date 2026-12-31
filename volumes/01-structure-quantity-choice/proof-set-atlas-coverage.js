"use strict";

(() => {
  const field = id => document.getElementById("cv-" + id);
  const group = field("class");
  const division = field("division");
  const scope = field("set");
  const use = field("use");
  const search = field("search");
  const normal = s => s.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ").trim();
  const rows = [...field("rows").children].map(li => ({
    li, code: li.dataset.division, recent: li.dataset.new === "true",
    tested: li.dataset.tested === "true", recovered: li.dataset.recovered === "true",
    promoted: li.dataset.wave < 4 && li.dataset.firstTest === "4",
    reused: !!li.querySelector('.cv-uses[data-reused="true"]'),
    context: !!li.querySelector('[data-role="context"]'),
    unused: !!li.querySelector('[data-role="unused"]'), links: [...li.querySelectorAll(".cv-uses a")],
    names: [...li.querySelectorAll("[data-role]")].map(span =>
      normal(span.querySelector("em").textContent + " " + span.querySelector("small").textContent)),
    detail: li.querySelector("details"),
    text: normal([...li.querySelectorAll(".cv-title, .cv-caption, .cv-uses a")].map(a => a.lastChild.textContent).join(" ")),
  }));
  const bars = document.querySelectorAll(".cv-range");
  function update() {
    const words = normal(search.value).split(" ").filter(Boolean);
    let visible = 0;
    const cases = new Set();
    for (const row of rows) {
      const selected = (!group.value || group.value[0] === row.code[0])
        && (!division.value || division.value === row.code)
        && (scope.value !== "new" || row.recent)
        && (scope.value !== "earlier" || !row.recent)
        && (scope.value !== "reused" || row.reused)
        && (scope.value !== "promoted" || row.promoted)
        && (scope.value !== "recovered" || row.recovered)
        && (use.value !== "tested" || row.tested)
        && (use.value !== "context" || row.context)
        && (use.value !== "unused" || row.unused)
        && words.every(word => row.text.includes(word) || row.names.some(name => name.includes(word)));
      row.li.hidden = !selected;
      if (selected) {
        visible++;
        for (const a of row.links) cases.add(a.hash);
        const senseMatch = words.length && row.names.some(name => words.every(word => name.includes(word)));
        if (use.value === "unused" || use.value === "context" || senseMatch ||
            words.some(word => !row.text.includes(word))) row.detail.open = true;
      }
    }
    field("total").textContent = visible ?
      `${visible} ${visible === 1 ? "concept" : "concepts"} · ${cases.size} distinct ${cases.size === 1 ? "case" : "cases"}` :
      "No concepts in this selection. Choose another division or clear the filters.";
  }
  function chooseClass(value) {
    group.value = value;
    division.value = "";
    for (const option of division.options) {
      option.hidden = !!(option.value && value && option.dataset.group !== value);
      option.disabled = option.hidden;
    }
    for (const link of bars) {
      if (link.dataset.range === value) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    }
    update();
  }
  function reset(value) {
    scope.value = "";
    use.value = "";
    for (const row of rows) row.detail.open = false;
    search.value = "";
    chooseClass(value);
  }
  for (const link of bars) link.addEventListener("click", () => {
    reset(link.dataset.range);
    field("heading").focus({ preventScroll: true });
  });
  group.addEventListener("change", () => chooseClass(group.value));
  for (const control of [scope, division, use]) control.addEventListener("change", update);
  search.addEventListener("input", update);
  field("clear").addEventListener("click", () => { reset(""); group.focus(); });
  document.querySelector(".cv-filter").hidden = false;
  const params = new URLSearchParams(location.search);
  const pick = (select, key) => {
    if ([...select.options].some(o => !o.disabled && o.value === params.get(key))) select.value = params.get(key);
  };
  pick(scope, "set");
  pick(use, "use");
  pick(group, "class");
  if (group.value) chooseClass(group.value);
  pick(division, "division");
  search.value = params.get("q") || "";
  update();
})();
