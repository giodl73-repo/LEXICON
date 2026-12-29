"use strict";

const assert = require("node:assert/strict");
const { read } = require("./lexicon_atlas");

const prefix = "context/waves/2026-08-21-funded-domain-gap-roadmap/LEXICON-COLLECTION-";

// Each row is a primary placement. A concept can contribute multiple senses
// and still gets only one link to any particular worked question.
function renderCoverage({ catalog, ledger, esc, href, usage }) {
  const plan = read(prefix + "WAVE-3-PLAN.md");
  const targets = [...plan.matchAll(/^\| (\d00) \| (\d+) \| (\d+) \| (\d+) \| (\d+) \|/gm)];
  const names = ["General works and computing", "Philosophy and psychology", "Religion",
    "Social sciences", "Language", "Natural sciences and mathematics", "Technology and applied sciences",
    "Arts and recreation", "Literature", "History and geography"];
  assert.equal(targets.length, names.length);
  const uses = [...usage.owners.values()];
  const tested = uses.filter(o => o.tested).length;
  const recovered = o => o.wave < 3 && !o.prior && o.links.size > 0;
  const senseCount = kind => [...usage.senses.keys()].filter(s => usage.use(s) === kind).length;
  const totals = { tested: senseCount("tested"), context: senseCount("context"), unused: senseCount("unused") };
  const paths = new Map([...catalog.entries.values()].map(e => [e.file, e]));
  const lines = read(prefix + "WAVE-3-DEWEY.tsv").trimEnd().split(/\r?\n/).slice(1);
  const rows = lines.map(line => {
    const [division, group, file, , name] = line.split("\t");
    const owner = paths.get(file);
    assert.equal(owner.title, name);
    assert.equal(group, division[0] + "00");
    assert(paths.delete(file));
    const use = usage.owners.get(owner.id);
    return { division, group, file, name, recent: use.wave === 3, use, senses: owner.senses };
  }).sort((a, b) => a.division.localeCompare(b.division) || a.name.localeCompare(b.name, "en"));
  assert.equal(paths.size, 0);
  assert.equal(rows.length, ledger.counts.entries);
  assert.equal(uses.filter(o => o.links.size).length, ledger.counts.entriesUsed);
  assert.equal(totals.tested + totals.context, ledger.counts.sensesUsed);
  const divisions = new Set(rows.map(row => row.division));
  const bars = targets.map(([, code, before, added, now, goal], i) => {
    const owned = rows.filter(r => r.group === code);
    assert.equal(owned.length, Number(now));
    assert.equal(owned.filter(r => r.recent).length, Number(added));
    assert.equal(owned.length - added, Number(before));
    const pct = n => (100 * n / goal).toFixed(2) + "%";
    const left = goal - now;
    return `<a class="cv-range" href="#concepts" data-range="${code}">
<span><b>${code}</b>${names[i]}</span>
<span class="cv-bar" aria-hidden="true"><i style="width:${pct(before)}"></i><i style="width:${pct(added)}"></i></span>
<span class="cv-now">${now} / ${goal}</span><span class="cv-gain">+${added}</span><span class="cv-gap">${left} left</span></a>`;
  });
  const options = Array.from({ length: 100 }, (_, i) => {
    const code = String(10 * i).padStart(3, "0");
    const total = rows.filter(r => r.division === code).length;
    return `<option data-group="${code[0]}00" value="${code}">${code} · ${total || "empty"}</option>`;
  });
  const entries = rows.map(r => {
    const { links, tested, wave } = r.use;
    const cases = [...links].map(([id, link]) =>
      `<a href="atlas.html#${id}" data-use="${link.tests.length ? "test" : "context"}"><b>${link.tests.length ? "Test" : "Context"}</b> ${esc(link.question)}</a>`).join("");
    const roles = r.senses.map(ref => {
      const use = usage.use(ref);
      return `<span data-role="${use}"><b>${{ tested: "Test", context: "Context", unused: "Unused" }[use]}</b> ${esc(catalog.senses.get(ref).title)}</span>`;
    });
    const qty = r.senses.filter(ref => usage.use(ref) === "tested").length;
    return `<li data-division="${r.division}" data-new="${r.recent}" data-used="${!!links.size}" data-wave="${wave}" data-tested="${tested}" data-recovered="${recovered(r.use)}">
<span class="cv-code">${r.division}${r.recent ? "<small>New</small>" : ""}</span>
<div class="cv-owner"><a href="${href(r.file)}" class="cv-title">${esc(r.name)}</a>
<details><summary>${qty} of ${roles.length} senses tested</summary>${roles.join("")}</details></div>
<div class="cv-uses">${cases || "<span>No case yet</span>"}</div></li>`;
  });
  return `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Coverage by subject · Lexicon Atlas</title>
<link rel="stylesheet" href="assets/site.css"><link rel="stylesheet" href="assets/atlas.css">
</head><body class="proof-site atlas">
<a class="site-skip" href="#main-content">Skip to content</a>
<header class="site-header"><div class="site-header__inner">
<a class="site-brand" href="index.html">Lexicon</a>
<nav class="site-nav" aria-label="Primary"><a href="tables.html">Tables</a><a href="reader.html">Reader</a><a href="atlas.html">Atlas</a><a href="coverage.html" aria-current="page">Coverage</a><a href="index.html#search">Search</a><a href="index.html#contents">Contents</a></nav>
</div></header>
<div class="site-main cv-main">
<main id="main-content" tabindex="-1">
<div class="cv-intro"><p class="site-kicker">Collection Wave 3 &nbsp; / &nbsp; Provisional Dewey placements</p>
<h1>Coverage by subject</h1>
<p>${rows.length} of 1,000 planned concepts across ${divisions.size} divisions.
All ${ledger.counts.entriesUsed} appear in the ${ledger.counts.cases} cases. Choose a class to explore its Tables and comparisons.</p></div>
<nav class="cv-bars" aria-label="Concepts by Dewey class">
<div class="cv-key"><span>Class</span><span>Earlier &nbsp; <b>+ Wave 3</b></span><span>Now / goal</span><span>Added</span><span>Gap</span></div>
${bars.join("\n")}
</nav>
<p class="cv-note">Bars show each class as a share of its own goal. Each concept counts once. The primary placement reflects its main question and awaits independent review.</p>
<section id="concepts" aria-labelledby="cv-heading">
<h2 id="cv-heading" tabindex="-1">Explore the concepts</h2>
<div class="cv-filter" hidden>
<label>Class<select id="cv-class"><option value="">All classes</option>${names.map((n, i) => `<option value="${i}00">${i}00 · ${n}</option>`).join("")}</select></label>
<label>Division<select id="cv-division"><option value="">All divisions</option>${options.join("")}</select></label>
<label>Collection<select id="cv-set"><option value="">All concepts</option>
<option value="new">Wave 3 · ${uses.filter(o => o.wave === 3).length}</option>
<option value="recovered">First case in Wave 3 · ${uses.filter(recovered).length}</option>
<option value="earlier">Before Wave 3 · ${uses.filter(o => o.wave < 3).length}</option></select></label>
<label>Use<select id="cv-use"><option value="">Any use</option><option value="tested">Tested · ${tested}</option><option value="context">Context only · ${rows.length - tested}</option>
<option value="unused">Has unused senses</option></select></label>
<label>Search<input type="search" id="cv-search" autocomplete="off" placeholder="Concept, sense or case"></label>
<button type="button" id="cv-clear">Clear</button>
</div>
<p class="cv-note">A test uses a sense in a comparison, even if the evidence falls short. Context explains a connection. Expand a Table’s sense count to see each role. Search covers names, senses and questions.</p>
<p class="cv-keyline"><span><b>${totals.tested.toLocaleString("en-US")}</b> senses tested</span><span><b>${totals.context.toLocaleString("en-US")}</b> context only</span><span><b>${totals.unused.toLocaleString("en-US")}</b> unused</span></p>
<output aria-live="polite" id="cv-total">${rows.length} concepts</output>
<ol id="cv-rows">${entries.join("\n")}</ol>
<a href="#main-content">Back to the chart ↑</a>
</section></main></div>
<footer class="site-footer">Internal candidate · Synthetic cases · Content © 2026 Gio Della-Libera · <a rel="license" href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></footer>
<script src="assets/atlas-coverage.js"></script>
</body></html>
`;
}

module.exports = { renderCoverage };
