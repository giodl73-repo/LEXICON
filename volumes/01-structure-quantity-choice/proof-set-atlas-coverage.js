"use strict";

(() => {
  const field = id => document.getElementById("cv-" + id);
  const group = field("class");
  const division = field("division");
  const scope = field("set");
  const search = field("search");
  const normal = s => s.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ").trim();
  const rows = [...field("rows").children].map(li => ({
    li, code: li.dataset.division, recent: li.dataset.new === "true", used: li.dataset.used === "true",
    text: normal([...li.querySelectorAll("a")].map(a => a.textContent).join(" ")),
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
        && (scope.value !== "used" || row.used)
        && (scope.value !== "gap" || !row.used)
        && words.every(word => row.text.includes(word));
      row.li.hidden = !selected;
      if (selected) {
        visible++;
        for (const a of row.li.querySelectorAll(":scope > div a")) cases.add(a.hash);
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
    search.value = "";
    chooseClass(value);
  }
  for (const link of bars) link.addEventListener("click", () => {
    reset(link.dataset.range);
    field("heading").focus({ preventScroll: true });
  });
  group.addEventListener("change", () => chooseClass(group.value));
  for (const control of [scope, division]) control.addEventListener("change", update);
  search.addEventListener("input", update);
  field("clear").addEventListener("click", () => { reset(""); group.focus(); });
  document.querySelector(".cv-filter").hidden = false;
  update();
})();
