"use strict";

// Print the Atlas as a Lexicon Reader supplement with one transferable
// method or one self-contained comparison per sheet. No remote resources.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");
const { chromium } = require("../browser/inspector/node_modules/playwright");
const { root, read, sha, digest, loadReference } = require("./lexicon_atlas");
const { loadCollection, clause } = require("./build_lexicon_atlas");
const { esc, title, label, disposition } = require("./render_lexicon_atlas");

const { atlasUsage, readerOrder } = require("./lexicon_atlas_usage");

const site = "target/proof-set-sim-79/";
const css = "volumes/01-structure-quantity-choice/proof-set-atlas-reader.css";
const git = (...args) => execFileSync("git", args, { cwd: root, encoding: "utf8", windowsHide: true }).trim();
const pad = n => String(n).padStart(2, "0");
const jump = (id, body) => `<a href="#${id}">${body}</a>`;
const value = v => esc(label(v));
function layout(proof, ledger) {
  const catalog = loadReference();
  const { collection, guides } = loadCollection(catalog);
  assert.deepEqual(ledger.pins, catalog.pins, "ledger pins are stale");
  assert.equal(ledger.collection, sha(read("guides/atlas/collection.json")));
  const { transfers } = atlasUsage(catalog, guides);
  const pages = [];
  let nr = 0;
  let nc = 0;
  const { ranges, casePages } = readerOrder(guides);
  assert.equal(collection.sections.length, ranges.at(-1)[1]);
  const contentsId = i => i === 0 ? "contents" : "contents-" + (i + 1);
  let currentIndex = "contents";
  let p = 2 + ranges.length;
  const sections = collection.sections.map(section => ({
    name: section.title,
    methods: section.guides.map(id => {
      const { recipe, results, file } = guides.get(id);
      const receipt = ledger.guides[nr];
      assert.equal(receipt.source, sha(read(file)));
      assert.equal(receipt.recipe, digest(recipe));
      return {
        recipe, number: ++nr, page: p++,
        cases: results.map(({ item, base, revision }, i) => {
          assert.equal(receipt.cases[i].id, item.id);
          assert.equal(receipt.cases[i].initial.sha256, base.sha256);
          assert.equal(receipt.cases[i].revised.sha256, revision.sha256);
          return { item, base, revision, n: ++nc, page: p++ };
        }),
      };
    }),
  }));
  function add(id, cls, head, html, foot) {
    pages.push(`<article id="${id}" class="${cls}">
<header><span>${jump("start", "Lexicon Reader")}&ensp; / &ensp;Atlas</span><span>${head}</span></header>
<div class="body">${html}</div>
<footer><span>${jump(currentIndex, "Contents")}&emsp;${foot}</span><b>${pages.length + 1}</b></footer></article>`);
  }
  const visits = [
    ["inked-ridge", "The black river", "Did a raised edge leave this mark?"],
    ["folded-line", "The unfinished phrase", "Where did the poet end the line?"],
    ["larger-island", "A map of two islands", "Can we compare areas by counting squares?"],
    ["auntie-at-the-door", "A greeting at the door", "Does calling someone Auntie make her a relative?"],
  ];
  add("start", "cover", "Collection 04", `
<div class="stripe"></div><p class="kicker">A collection of worked questions</p>
<h1>Lexicon Atlas</h1>
<p class="lead">185 recipes for comparing explanations<br>750 cases that turn on a single change</p>
<div class="intro">Take a side. Check what it would require.<br>Change one fact and see what still holds.</div>
<h3>Four places to start</h3>
${visits.map(([id, name, q]) => jump(id, `<b>${name}</b><span>${q}</span>`)).join("")}
<p class="notice">Internal candidate · All cases are synthetic.<br>
${jump("notes", "Edition and method")} &ensp; / &ensp; ${jump("contents", "All 185 recipes")} &ensp; / &ensp; ${jump("contents-10", "New in Wave 4")}</p>`,
  "Gio Della-Libera &ensp; · &ensp; 2026");
  const contents = ranges.map(([start, end, name], i) => {
    const groups = sections.slice(start, end);
    const label = pad(groups[0].methods[0].number) + "–" + pad(groups.at(-1).methods.at(-1).number);
    return { name, groups, label, id: contentsId(i) };
  });
  for (const [i, { name, groups, label, id }] of contents.entries()) {
    const tabs = contents.map((c, j) => i === j ? `<b>${c.label}</b>` : jump(c.id, c.label)).join("");
    add(id, "contents", `Contents &ensp; / &ensp; ${i + 1} of ${contents.length}`, `
<h2>${esc(name)}</h2>
${groups.map(g => `<h3>${esc(g.name)}</h3>` +
  g.methods.map(m => jump(m.recipe.id, `<span>${pad(m.number)}</span><b>${esc(m.recipe.title)}</b><em>${m.cases.length} cases</em><strong>${m.page}</strong>`)).join("")
).join("")}
<p class="direction"><span>Recipes</span>${tabs}</p>`,
      `${jump("notes", "How to read the checks")} &ensp; · &ensp; Recipes ${label}`);
  }
  const states = t => `<span class="${t}">${esc(title(t))}</span>`;
  const cases = sections.flatMap(s => s.methods.flatMap(m => m.cases));
  for (const section of sections) {
    const { name, methods } = section;
    currentIndex = contents.find(c => c.groups.includes(section)).id;
    for (const { recipe, number, page, cases: group } of methods) {
      const method = "Recipe " + pad(number);
      assert.equal(page, pages.length + 1);
      add(recipe.id, "method", esc(name), `
<p class="kicker">${method}</p>
<h2>${esc(recipe.title)}</h2>
<p class="lead">${esc(recipe.reader)}</p>
<p class="methodtext">${esc(recipe.method)}</p>
<h3>Reuse these checks</h3>
<table><colgroup><col style="width:17%"><col style="width:26%"><col style="width:22%"><col style="width:25%"><col style="width:10%"></colgroup>
<thead><tr><th>Check</th><th>Observation</th><th>Test</th><th>Criterion</th><th>Unit</th></tr></thead>
<tbody>${recipe.checks.map(c => `<tr><th>${esc(title(c.id))}</th>${clause(c).map(t => `<td>${esc(t)}</td>`).join("")}</tr>`).join("")}</tbody></table>
<div class="stop"><h3>Where to stop</h3><p>${esc(recipe.limit)}</p></div>
<h3>Take the method to another case</h3>
<div class="route">${group.map(c => jump(c.item.id, `<span>${String(c.n).padStart(3, "0")}</span><b>${transfers.has(c.item.id) ? '<i class="transfer">Transfer</i> ' : ""}${esc(c.item.question)}</b><strong>${c.page}</strong>`)).join("")}</div>`,
      jump(currentIndex, method) + " &ensp; · &ensp; " + esc(name));
      for (const { item, n, base, revision, page: casePage } of group) {
        assert.equal(casePage, pages.length + 1);
        assert.equal(casePage, casePages.get(item.id), "reference page mismatch " + item.id);
        const rev = item.revision;
        const c = base.checks.find(check => check.id === rev.check);
        const changed = recipe.checks.find(rule => rule.id === rev.check);
        const other = cases[n];
        const routes = group.filter(g => g.item.id !== item.id && transfers.has(g.item.id))
          .map(g => jump(g.item.id, "Transfer p. " + g.page)).join(" &ensp; ");
        const row = key => `<tr><td>${esc(item[key])}</td><td>${disposition(item.readings.initial[key])}</td><td>${disposition(item.readings.revised[key])}</td></tr>`;
        const explain = (ref, use) => `<p><span>${use}</span> <b>${esc(title(catalog.senses.get(ref.sense).title))}</b> ${esc(ref.reason)}</p>`;
        add(item.id, "case", jump(recipe.id, method + " &ensp; / &ensp; " + esc(name)), `
<p class="kicker">Case ${String(n).padStart(3, "0")} &ensp; · &ensp; ${esc(title(item.id))}${transfers.has(item.id) ? " &ensp; · &ensp; Transfer" : ""}</p>
<h2>${esc(item.question)}</h2>
<p class="observation">${esc(item.observations)}</p>
<table><colgroup><col style="width:65%"><col style="width:17%"><col></colgroup>
<thead><tr><th>Two readings</th><th>Initially</th><th>Revised</th></tr></thead>
<tbody>${row("proposal")}${row("rival")}</tbody></table>
<table><colgroup><col style="width:16%"><col style="width:26%"><col style="width:28%"><col></colgroup>
<thead><tr><th>Check</th><th>Observed</th><th>Required</th><th>Initial → revised</th></tr></thead>
<tbody>${base.checks.map((check, i) => `<tr><th>${esc(title(check.id))}${recipe.checks[i].unit ? `<small>${esc(recipe.checks[i].unit)}</small>` : ""}</th><td>${value(check.observed)}</td><td>${value(check.criterion)}</td><td>${states(check.outcome)}${check.id === c.id ? " → " + states(revision.checks[i].outcome) : " · unchanged"}</td></tr>`).join("")}</tbody></table>
<p class="decision"><b>Initially</b> ${esc(item.judgment)}</p>
<div class="change"><p><b>Change one input</b> ${esc(rev.evidence)}</p>
<p>${esc(changed[rev.field])} &ensp; ${value(c[rev.field])} → ${value(rev.value)}</p></div>
<p class="decision"><b>After the change</b> ${esc(rev.judgment)}</p>
<div class="senses"><h3>What the concepts contribute</h3>${base.checks.map(ref => explain(ref, "Test")).join("")}${(item.context || []).map(ref => explain(ref, "Context")).join("")}</div>
<p class="small">${jump(recipe.id, "See the recipe")} &emsp; ${esc(item.id)} &ensp; · &ensp; ${base.state} → ${revision.state}${routes ? " &emsp; " + routes : ""}</p>`,
        jump(recipe.id, method) + " &ensp; · &ensp; " + (other ? jump(other.item.id, "Next case →") : jump("notes", "Edition and method →")));
      }
    }
  }
  currentIndex = "contents";
  add("notes", "notes", "Edition and method", `
<h2>What changed?</h2>
<p class="lead">A new fact can settle a check while leaving the original disagreement very much alive.</p>
<h3>Read a case</h3>
<p>Start with the two readings and the observations. The first two columns of evidence show what was known and what the claim required. Predict whether the proposed change could reverse a check. The recipe explains how each comparison works and where it stops.</p>
<p>Tests compare evidence with a criterion. Context explains the question. In the ${transfers.size} transfer cases the same checks apply to concepts from earlier waves. Compare ${jump("inked-ridge", "a printed line")}, ${jump("wax-letter", "a seal in wax")} and ${jump("repeat-tile", "a tile border")}.</p>
<p>A supported reading has a stated reason. A plausible one remains in play. Rejected means the evidence rules it out, open means information is missing, and outside scope means the question has changed.</p>
<h3>Follow a trace</h3>
<p>The trace is complete if the listed checks pass. A mismatch or unknown leaves it incomplete. The check results and the editorial reading answer different questions. Consider ${jump("rule-fairness", "the timed application")}. A full roster documents equal minutes but cannot choose the fairest rule.</p>
<p>The companion’s <b>atlas.html</b> contains each query. Search for a case by its title or ID, follow the sense links to the reference and download the original and revised traces. Both travel with the case under one ID.</p>
<h3>Edition record</h3>
<p>Collection Wave 4 &ensp; · &ensp; ${proof.edition} &ensp; · &ensp; internal candidate<br>
All ${nc} cases are synthetic. Across ${nr} recipes, each of the ${catalog.entries.size} Tables supplies a tested input. Some senses remain unused. These checks do not establish reader outcomes.</p>
<p class="pin">Source &ensp; ${esc(proof.source_commit)}${proof.workspace_dirty_at_render ? " (working copy)" : ""}<br>Ledger &ensp; ${proof.site_checks.atlas_ledger_sha256}</p>
<p class="legal">Lexicon by Gio Della-Libera &ensp; · &ensp; © 2026 Gio Della-Libera<br>Content licensed under CC BY-NC 4.0 &ensp; · &ensp; Software licensed under MIT<br>github.com/giodl73-repo/LEXICON</p>`, "Internal proof");
  assert.equal(nr, ledger.counts.recipes);
  assert.equal(nc, ledger.counts.cases);
  assert.equal(pages.length, 2 + contents.length + nr + nc);
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Lexicon Reader · Atlas · Collection 04</title><style>${read(css)}</style></head><body>${pages.join("\n")}</body></html>`;
}

async function run() {
  const proof = JSON.parse(read(site + "manifest.json"));
  const ledger = read("guides/atlas/ledger.json");
  const clean = process.argv.includes("--require-clean-source");
  assert.equal(git("rev-parse", "HEAD"), proof.source_commit, "render sim-79 from the current commit");
  const dirty = () => !!git("status", "--porcelain");
  assert.equal(dirty(), proof.workspace_dirty_at_render, "render sim-79 from the current checkout");
  if (clean) assert(!proof.workspace_dirty_at_render, "a clean checkout is required");
  assert.equal(proof.edition, "sim-79");
  assert.equal(proof.site_checks.atlas_ledger_sha256, sha(ledger));
  const html = layout(proof, JSON.parse(ledger));
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage();
    await page.emulateMedia({ media: "print" });
    await page.setContent(html);
    const stats = await page.evaluate(async () => {
      await document.fonts.ready;
      const all = sel => Array.from(document.querySelectorAll(sel));
      const ids = all("[id]").map(e => e.id);
      if (new Set(ids).size !== ids.length) throw Error("repeated destination");
      const links = all("a");
      for (const a of links) {
        if (!a.hash || !ids.includes(a.hash.slice(1))) throw Error("bad destination " + a.href);
      }
      const dense = [];
      const pages = all("article");
      for (const el of pages) {
        const body = el.querySelector(".body");
        const footer = el.querySelector("footer");
        const fits = () => body.getBoundingClientRect().bottom <= footer.getBoundingClientRect().top - 8;
        for (const density of ["compact", "short"]) {
          if (fits()) break;
          el.classList.add(density);
        }
        if (!fits()) throw Error(el.id + " overflows by " + (body.getBoundingClientRect().bottom - footer.getBoundingClientRect().top));
        if (el.classList.contains("compact")) dense.push(el.id);
        for (const element of el.querySelectorAll("td,th,p,h2,header,footer")) {
          if (element.scrollWidth > element.clientWidth + 1) throw Error("wide text " + element.innerText);
        }
      }
      return { pages: pages.length, cases: all(".case").length, recipes: all(".method").length, links: links.length, dense };
    });
    assert.equal(stats.pages, 951);
    assert.equal(stats.cases, 750);
    assert.equal(stats.recipes, 185);
    const data = await page.pdf({ printBackground: true, preferCSSPageSize: true, tagged: true, outline: true });
    const pdf = data.toString("latin1");
    assert.equal((pdf.match(/\/Type\s*\/Page\b/g) || []).length, stats.pages, "unexpected pagination");
    assert(!pdf.includes("file:///"), "absolute link in PDF");
    assert.equal(git("rev-parse", "HEAD"), proof.source_commit, "source changed while rendering");
    if (clean) assert(!dirty(), "source changed while rendering");
    const artifact = "Lexicon-Reader-Atlas-sim-79.pdf";
    fs.writeFileSync(path.join(root, site, artifact), data);
    const receipt = {
      artifact, edition: proof.edition, status: "internal candidate", synthetic: true,
      source_commit: proof.source_commit, workspace_dirty_at_render: proof.workspace_dirty_at_render,
      ledger_sha256: sha(ledger), browser: browser.version(), sha256: sha(data), bytes: data.length,
      ...stats,
    };
    fs.writeFileSync(path.join(root, site, artifact + ".manifest.json"), JSON.stringify(receipt, null, 2) + "\n");
    console.log("OK Reader", JSON.stringify(receipt));
  } finally {
    await browser.close();
  }
}

run().catch(error => { console.error(error); process.exitCode = 1; });
