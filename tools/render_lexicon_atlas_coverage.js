"use strict";

const assert = require("node:assert/strict");
const { fragment } = require("./link_lexicon_atlas_senses");
const { read } = require("./lexicon_atlas");

const prefix = "context/waves/2026-08-21-funded-domain-gap-roadmap/LEXICON-COLLECTION-";

// Each row is a primary placement. A concept can contribute multiple senses
// and still gets only one link to any particular worked question.
function renderCoverage({ catalog, ledger, esc, href, usage, questions, orientations }) {
  const plan = read(prefix + "WAVE-5-PLAN.md");
  const goals = new Map(Array.from(read(prefix + "PROGRAM.md").matchAll(
    /^\| (\d00) [^|]+\| \d+ \| (\d+) \|/gm), ([, key, target]) => [key, target]));
  const targets = Array.from(plan.matchAll(/^\| (\d00) \| (\d+) \| (\d+) \| (\d+) \|/gm),
    match => [...match, goals.get(match[1])]);
  const names = ["General works and computing", "Philosophy and psychology", "Religion",
    "Social sciences", "Language", "Natural sciences and mathematics", "Technology and applied sciences",
    "Arts and recreation", "Literature", "History and geography"];
  assert.equal(targets.length, names.length);
  const uses = [...usage.owners.values()];
  const tested = uses.filter(o => o.tested).length;
  const recovered = o => o.wave < 3 && o.firstUse === 3;
  const newlyTested = o => o.wave < 4 && o.firstTest === 4;
  // Keep the earlier first-test route available alongside this edition's transfers.
  const reused = o => o.wave < 5 && [...o.links.keys()].some(id => {
    const entry = usage.cases.get(id);
    return entry.wave === 5 && entry.transfer;
  });
  const withRole = role => [...catalog.entries.values()].filter(e => e.senses.some(s => usage.use(s) === role)).length;
  const senseCount = kind => [...usage.senses.keys()].filter(s => usage.use(s) === kind).length;
  const totals = { tested: senseCount("tested"), context: senseCount("context"), unused: senseCount("unused") };
  const paths = new Map([...catalog.entries.values()].map(e => [e.file, e]));
  const lines = read(prefix + "WAVE-5-DEWEY.tsv").trimEnd().split(/\r?\n/).slice(1);
  const rows = lines.map(line => {
    const [division, group, file, , name] = line.split("\t");
    const owner = paths.get(file);
    assert.equal(owner.title, name);
    assert.equal(group, division[0] + "00");
    assert(paths.delete(file));
    const use = usage.owners.get(owner.id);
    return { division, group, file, name, recent: use.wave === 5, use, senses: owner.senses };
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
    assert.equal(Number(goal), Number(now), "commission does not meet program target " + code);
    const present = new Set(owned.map(r => r.division)).size;
    return `<a class="cv-range" href="#concepts" data-range="${code}">
<span><b>${code}</b>${names[i]}</span>
<span class="cv-bar" aria-hidden="true"><i style="width:${pct(before)}"></i><i style="width:${pct(added)}"></i></span>
<span class="cv-now">${now} / ${goal}</span><span class="cv-gain">+${added}</span><span class="cv-gap">${present} / 10</span></a>`;
  });
  const options = Array.from({ length: 100 }, (_, i) => {
    const code = String(10 * i).padStart(3, "0");
    const total = rows.filter(r => r.division === code).length;
    return `<option data-group="${code[0]}00" value="${code}">${code} · ${total || "empty"}</option>`;
  });
  const entries = rows.map(r => {
    const { links, tested, wave } = r.use;
    const question = orientations.get(catalog.senses.get(r.senses[0]).owner.id);
    const cases = [...links].map(([id, link]) =>
      `<a href="atlas.html#${id}" data-use="${link.tests.length ? "test" : "context"}"><b>${link.tests.length ? "Test" : "Context"}</b> ${esc(link.question)}</a>`).join("");
    const roles = r.senses.map(ref => {
      const use = usage.use(ref);
      const { tests, context } = usage.senses.get(ref);
      const linksTo = (ids, action) => ids.map((id, i) =>
        `<a href="atlas.html#${id}" title="${esc(usage.cases.get(id).question)}">${action}${ids.length > 1 ? " " + (i + 1) : ""} ↗</a>`).join("");
      return `<span data-role="${use}"><b>${{ tested: "Test", context: "Context", unused: "Unused" }[use]}</b> <a href="${href(r.file)}${fragment(ref)}"><em>${esc(catalog.senses.get(ref).title)}</em></a><small>${esc(questions.get(ref))}</small>${linksTo(tests, "Check")}${linksTo(context, "Note")}</span>`;
    });
    const qty = r.senses.filter(ref => usage.use(ref) === "tested").length;
    return `<li data-division="${r.division}" data-new="${r.recent}" data-used="${!!links.size}" data-wave="${wave}" data-tested="${tested}" data-recovered="${recovered(r.use)}" data-first-test="${r.use.firstTest}">
<span class="cv-code">${r.division}${r.recent ? "<small>New</small>" : ""}</span>
<div class="cv-owner"><a href="${href(r.file)}" class="cv-title">${esc(r.name)}</a>
${question ? `<span class="cv-caption">${esc(question)}</span>` : ""}
<details><summary>${qty} of ${roles.length} senses tested</summary>${roles.join("")}</details></div>
<div class="cv-uses" data-reused="${reused(r.use)}">${cases || "<span>No case yet</span>"}</div></li>`;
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
<div class="cv-intro"><p class="site-kicker">Collection Wave 5 &nbsp; / &nbsp; Provisional Dewey placements</p>
<h1>Coverage by subject</h1>
<p>The collection reaches its target in all ten classes. It covers ${divisions.size} of 100 divisions.
All ${tested} have a direct test in at least one of ${ledger.counts.cases} cases. Choose a class to explore its Tables.</p>
<p><a href="?set=reused#concepts">${uses.filter(reused).length} earlier Tables</a> supply checks for
<a href="atlas.html?scope=transfer-5">the new transfer cases</a>. Open a Table below to see which senses still need a worked test.</p></div>
<nav class="cv-bars" aria-label="Concepts by Dewey class">
<div class="cv-key"><span>Class</span><span>Earlier &nbsp; <b>+ Wave 5</b></span><span>Now / goal</span><span>Added</span><span>Divisions</span></div>
${bars.join("\n")}
</nav>
<p class="cv-note">Each bar shows earlier and new concepts against the class target. Each Table has one provisional home. The final column counts divisions with at least one Table. A class can meet its target and still have gaps.</p>
<section id="concepts" aria-labelledby="cv-heading">
<h2 id="cv-heading" tabindex="-1">Explore the concepts</h2>
<div class="cv-filter" hidden>
<label>Class<select id="cv-class"><option value="">All classes</option>${names.map((n, i) => `<option value="${i}00">${i}00 · ${n}</option>`).join("")}</select></label>
<label>Division<select id="cv-division"><option value="">All divisions</option>${options.join("")}</select></label>
<label>Collection<select id="cv-set"><option value="">All concepts</option>
<option value="new">Wave 5 · ${uses.filter(o => o.wave === 5).length}</option>
<option value="reused">Earlier, tested in Wave 5 transfers · ${uses.filter(reused).length}</option>
<option value="promoted">Earlier, first test in Wave 4 · ${uses.filter(newlyTested).length}</option>
<option value="recovered">First case in Wave 3 · ${uses.filter(recovered).length}</option>
<option value="earlier">Before Wave 5 · ${uses.filter(o => o.wave < 5).length}</option></select></label>
<label>Senses<select id="cv-use"><option value="">Any use</option><option value="tested">Has tests · ${tested}</option>
<option value="context">Context only · ${withRole("context")}</option>
<option value="unused">Has unused · ${withRole("unused")}</option></select></label>
<label>Search<input type="search" id="cv-search" autocomplete="off" placeholder="Concept, sense or case"></label>
<button type="button" id="cv-clear">Clear</button>
</div>
<p class="cv-note">A test uses a sense in a comparison, even if the evidence falls short. Context explains a connection. Filter for Tables with at least one sense in a given role. Expand a sense count to see the question it answers. Its name opens the exact Table row. Check and Note open the cases. Search includes the wording of the questions.</p>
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
