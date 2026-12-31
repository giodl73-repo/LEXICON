"use strict";
(() => {
  const id = key => document.getElementById(key);
  const field = id("term");
  const form = id("finder");
  if (!field || !form) return;
  const normalize = term=>term.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
  const rows = Array.from(document.querySelectorAll("tr[id^=concept-],section.source"))
    .map(row=>[row, normalize(row.textContent + " " + row.id)]);
  const groups = Array.from(document.querySelectorAll("h2[id^=d]")).map(title=>[title,title.nextElementSibling]);
  function filter() {
    const terms = normalize(field.value).split(/\s+/);
    let count=0;
    for (const [row, body] of rows) {
      row.hidden = !terms.every(term=>body.includes(term));
      if (!row.hidden) count++;
    }
    for (const [title,box] of groups) {
      if (box && box.classList.contains("frame")) box.hidden = title.hidden = !box.querySelector("tbody tr:not([hidden])");
    }
    id("total").textContent=count+" of "+rows.length;
    if (id("divisions")) id("divisions").hidden=field.value.trim() !== "";
  }
  field.addEventListener("input",filter);
  id("clear").addEventListener("click",()=>{
    field.value="";
    filter();
    field.focus();
  });
  function reveal() {
    const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (target && target.closest("[hidden]")) {
      field.value="";
      filter();
      target.scrollIntoView();
    }
  }
  window.addEventListener("hashchange",reveal);
  form.hidden=false;
  filter();
  reveal();
})();
