"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { loadCollection, clause } = require("./build_lexicon_atlas");
const { atlasUsage, readerOrder } = require("./lexicon_atlas_usage");
const { fragment, linkSenses } = require("./link_lexicon_atlas_senses");
const { renderCoverage } = require("./render_lexicon_atlas_coverage");
const { prepareCollectionBook } = require("./prepare_lexicon_atlas_book");
const { read, sha, digest, loadReference } = require("./lexicon_atlas");

const esc = value => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const title = value => value[0].toUpperCase() + value.slice(1).replaceAll("-", " ");
const label = value => value === null ? "Unknown" : Array.isArray(value) ?
  value.join(", ") || "None found" : typeof value === "number" ? value.toLocaleString("en-US") : value;
const disposition = value => ({ selected: "Supported", "retained-option": "Plausible",
  unresolved: "Open", "not-applicable": "Outside scope", rejected: "Rejected" })[value];
const state = outcome => `<span class="at-state at-${outcome}">${title(outcome)}</span>`;

function render(directory) {
  const catalog = loadReference();
  const { collection, guides } = loadCollection(catalog);
  const ledger = JSON.parse(read("guides/atlas/ledger.json"));
  assert.deepEqual(ledger.pins, catalog.pins, "Atlas pins are stale");
  const records = JSON.parse(fs.readFileSync(path.join(directory, "search-index.json"), "utf8").replace(/^\uFEFF/, ""));
  const hrefs = new Map(records.map(r => [r.path, r.href]));
  function href(file) {
    const page = hrefs.get(file);
    assert(page && /^entries\/[a-z0-9-]+\.html$/i.test(page), "missing Reader page " + file);
    return esc(page);
  }

  const sense = ({ sense: ref, reason }) => {
    const entry = catalog.senses.get(ref);
    return `<li><a href="${href(entry.owner.file)}${fragment(ref)}" title="${esc(entry.owner.title)}" data-sense="${esc(ref)}">${esc(title(entry.title))}</a> ${esc(reason)}</li>`;
  };
  function trace(t, name) {
    return `<details class="at-trace"><summary>${name} trace · ${t.state}</summary>
<p>SHA-256 <code>${t.sha256}</code></p>
<button type="button" data-save="${t.query}">Save query file</button><pre tabindex="0">${esc(t.text)}</pre></details>`;
  }

  let number = 0;
  const sidebar = [];
  const articles = [];
  const usage = atlasUsage(catalog, guides);
  const captions = linkSenses({ directory, catalog, usage, href, title, esc });
  const waveCount = number => [...usage.cases.values()].filter(c => c.wave === number).length;
  const transferCount = wave => [...usage.transfers].filter(id => usage.cases.get(id).wave === wave).length;
  const topics = collection.sections.map(s => {
    const count = s.guides.reduce((n, id) => n + guides.get(id).results.length, 0);
    return `<option value="topic-${collection.sections.indexOf(s)}">${esc(s.title)} · ${count}</option>`;
  });
  const all = [...guides.values()].flatMap(g => g.results);
  for (const section of collection.sections) {
    const groups = [];
    for (const id of section.guides) {
      const { recipe, results, file } = guides.get(id);
      const receipt = ledger.guides.find(r => r.id === id);
      assert.equal(receipt.recipe, digest(recipe));
      assert.equal(receipt.source, sha(read(file)));
      assert.equal(receipt.reading, sha(read(`guides/atlas/${id}.md`)));
      const guidePage = href(`guides/atlas/${id}.md`);
      const items = [];
      const transfers = results.filter(r => usage.transfers.has(r.item.id)).map(r => r.item);
      for (const { item, base, revision, senses } of results) {
        const saved = receipt.cases.find(c => c.id === item.id);
        assert.equal(base.sha256, saved.initial.sha256);
        assert.equal(revision.sha256, saved.revised.sha256);
        const index = ++number;
        const name = title(item.id);
        const check = recipe.checks.find(c => c.id === item.revision.check);
        const changed = item.revision.field;
        const before = item.inputs[check.id][changed];
        const reading = (key, letter) => `<div><p class="at-reading"><b>${letter}</b> ${esc(item[key])}</p>
<p class="at-verdict"><span>${disposition(item.readings.initial[key])}</span><span class="at-revised">${item.readings.initial[key] === item.readings.revised[key] ? " (unchanged)" : " → " + disposition(item.readings.revised[key])}</span></p></div>`;
        const checks = base.checks.map((c, i) => {
          const rule = recipe.checks[i];
          const rev = revision.checks[i];
          const marker = c.id === check.id;
          const field = key => marker && changed === key ?
            `<span class="at-old">${esc(label(c[key]))}</span><span class="at-revised"><span class="at-arrow"> → </span><strong>${esc(label(rev[key]))}</strong></span>` :
            esc(label(c[key]));
          return `<tr${marker ? ' class="at-affected"' : ""}><th scope="row">${title(rule.id)}<small>${esc(clause(rule)[1])}${rule.unit ? " · " + esc(rule.unit) : ""}</small></th>
<td data-column="Observed">${field("observed")}</td><td data-column="Required">${field("criterion")}</td>
<td data-column="Result">${state(c.outcome)}${marker ? `<span class="at-revised"> → ${state(rev.outcome)}</span>` : ""}</td></tr>`;
        }).join("");
        const rules = recipe.checks.map(r => {
          const [input, test, criterion, unit] = clause(r);
          return `<tr><th scope="row">${title(r.id)}</th><td>${esc(input)}</td><td>${test}</td><td>${esc(criterion)}</td><td>${esc(unit)}</td></tr>`;
        }).join("");
        const isTransfer = usage.transfers.has(item.id);
        const route = (isTransfer ? `<span class="at-bridge">Transfer case · Checks use earlier Tables</span>` : "") +
          transfers.filter(t => t.id !== item.id).map(t =>
            `<a class="at-bridge" href="#${t.id}">${transfers.length === 1 ? "Try the transfer case" : "Transfer · " + esc(title(t.id))} →</a>`).join("");
        const transfer = results.filter(row => row.item.id !== item.id).map(row =>
          `<li><a href="#${row.item.id}">${esc(row.item.question)}</a></li>`).join("");
        const search = [section.title, recipe.title, item.question, item.observations, item.proposal, item.rival,
          ...senses.flatMap(ref => [ref, catalog.senses.get(ref).title, catalog.senses.get(ref).owner.title, captions.questions.get(ref)])].join(" ");
        items.push(`<a href="#${item.id}" data-case="${item.id}" data-wave="${usage.waveOf.get(id)}" data-transfer="${isTransfer}" data-result="${base.state}-${revision.state}" data-topic="topic-${collection.sections.indexOf(section)}" data-search="${esc(search)}"><span>${String(index).padStart(2, "0")}</span>${esc(name)}</a>`);
        articles.push(`<article class="at-case" id="${item.id}" tabindex="-1" aria-labelledby="q-${item.id}">
<div class="at-path"><span>${esc(section.title)}</span><span>${esc(name)} · ${index} / ${all.length}</span></div>
<h2 id="q-${item.id}">${esc(item.question)}</h2>
<div class="at-recipe-line">Recipe <a href="${guidePage}">${esc(recipe.title)}</a>${route}</div>
<section class="at-evidence"><h3>Synthetic observations</h3><p>${esc(item.observations)}</p></section>
<div class="at-toolbar">
<h3>Two readings</h3><div role="group" aria-label="Evidence view"><button type="button" data-mode="initial" aria-pressed="false">Initial</button><button type="button" data-mode="compare" aria-pressed="true">Compare</button></div>
</div>
<div class="at-readings">${reading("proposal", "A")}${reading("rival", "B")}</div>
<section class="at-change at-revised"><h3>Change one input</h3><p>${esc(item.revision.evidence)}</p>
<div>${esc(check[changed])} · <b>${esc(label(before))} → ${esc(label(item.revision.value))}</b></div></section>
<table class="at-checks"><caption>Checking the evidence</caption><thead><tr><th>Check</th><th>Observed</th><th>Required</th><th>Result</th></tr></thead><tbody>${checks}</tbody></table>
<div class="at-outcomes">
<section><h3>Initial reading</h3><p>${esc(item.judgment)}</p></section>
<section class="at-revised"><h3>Revised reading</h3><p>${esc(item.revision.judgment)}</p></section>
</div>
<button type="button" class="at-reveal" data-reveal>Reveal the changed input and compare</button>
<details><summary>How to reuse this recipe</summary><p>${esc(recipe.method)}</p><table><thead><tr><th>Check</th><th>Input</th><th>Test</th><th>Criterion</th><th>Unit</th></tr></thead><tbody>${rules}</tbody></table><p><b>Where to stop</b> · ${esc(recipe.limit)}</p>
<a href="${guidePage}#guides__atlas__${id}md__${item.id}">Open the full Factor Guide</a></details>
<details><summary>Concepts in this case · ${senses.length}</summary><h3>Tested inputs</h3><ul>${base.checks.map(sense).join("")}</ul>
${item.context?.length ? `<h3>Supporting context</h3><ul>${item.context.map(sense).join("")}</ul>` : ""}</details>
<details><summary>Inspect the two query traces</summary>
<p>The local checks compare the recorded inputs. Lexicon validates each trace against the same reference and relation set. Complete means every listed check passed. Incomplete keeps failed and missing inputs visible. The readings are editorial judgments.</p>
${trace(base, "Initial")}${trace(revision, "Revised")}</details>
<section class="at-next"><h3>Try this recipe again</h3><ul>${transfer}</ul></section>
<nav class="at-sequence" aria-label="Adjacent cases">${index > 1 ? `<a href="#${all[index-2].item.id}">← ${title(all[index-2].item.id)}</a>` : "<span></span>"}
${index < all.length ? `<a href="#${all[index].item.id}">${title(all[index].item.id)} →</a>` : '<a href="#road-safety">First case →</a>'}</nav>
</article>`);
      }
      groups.push(`<div class="at-group"><h3>${esc(recipe.title)}</h3>${items.join("")}</div>`);
    }
    sidebar.push(`<section class="at-topic"><h2>${esc(section.title)}</h2>${groups.join("")}</section>`);
  }
  assert.equal(number, ledger.counts.cases);
  const indexPage = href("guides/atlas/INDEX.md");
  const body = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Lexicon Atlas · Worked cases</title>
<link rel="stylesheet" href="assets/site.css">
<link rel="stylesheet" href="assets/atlas.css">
</head>
<body class="proof-site atlas">
<a class="site-skip" href="#main-content">Skip to content</a>
<header class="site-header"><div class="site-header__inner">
<a class="site-brand" href="index.html">Lexicon</a>
<nav class="site-nav" aria-label="Primary"><a href="tables.html">Tables</a><a href="reader.html">Reader</a><a href="atlas.html" aria-current="page">Atlas</a><a href="coverage.html">Coverage</a><a href="compose.html">Work with a question</a><a href="index.html#search">Search</a><a href="index.html#contents">Contents</a></nav>
</div></header>
<div class="site-main at-frame">
<aside class="at-directory" aria-label="Browse cases">
<div class="at-directory-head"><h1>Lexicon Atlas</h1><p>${ledger.counts.recipes} recipes · ${ledger.counts.cases} worked cases</p></div>
<details id="at-browser" open><summary>Browse cases</summary>
<div class="at-filter"><label for="at-query">Find a case, recipe or concept</label>
<input id="at-query" type="search" autocomplete="off" placeholder="Search the Atlas">
<select id="at-scope" aria-label="Filter cases by wave or subject">
<option value="">All collections · ${all.length}</option>
<option value="5">New in Wave 5 · ${waveCount(5)}</option>
<option value="transfer-5">Wave 5 transfers · ${transferCount(5)}</option>
<option value="4">Wave 4 · ${waveCount(4)}</option>
<option value="transfer-4">Wave 4 transfers · ${transferCount(4)}</option>
<option value="transfer">All transfers · ${usage.transfers.size}</option>
<option value="transfer-3">Wave 3 transfers · ${transferCount(3)}</option>
<option value="3">Wave 3 · ${waveCount(3)}</option>
<option value="2">Wave 2 · ${waveCount(2)}</option>
<option value="1">Wave 1 · ${waveCount(1)}</option>
<optgroup label="By subject">${topics.join("")}</optgroup>
</select>
<select id="at-result" aria-label="Filter cases by check results">
<option value="">Any check results</option>
<option value="incomplete-complete">All checks pass after the change</option>
<option value="complete-incomplete">Lose support after the change</option>
<option value="incomplete-incomplete">Stay incomplete</option>
${all.some(r => r.base.state === "complete" && r.revision.state === "complete") ? '<option value="complete-complete">All checks pass both times</option>' : ""}
</select>
<div><output for="at-query at-scope at-result" id="at-count" aria-live="polite">${all.length} cases</output> <button type="button" id="at-reset">Clear</button></div></div>
<nav aria-label="Cases by recipe" id="at-links">${sidebar.join("")}</nav></details>
<a class="at-all" href="${indexPage}">Read the complete index →</a>
</aside>
<main id="main-content" tabindex="-1"><noscript>All cases are shown. Use the index to jump to a question.</noscript>
${articles.join("\n")}
</main></div>
<footer class="site-footer">Internal candidate · Synthetic worked examples · Content © 2026 Gio Della-Libera · <a rel="license" href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></footer>
<script src="assets/atlas.js"></script>
</body></html>
`;
  const volume = "volumes/01-structure-quantity-choice/proof-set-atlas.";
  for (const ext of ["js", "css"]) {
    fs.writeFileSync(path.join(directory, "assets", "atlas." + ext), read(volume + ext).replace(/\r\n/g, "\n"));
  }
  fs.writeFileSync(path.join(directory, "atlas.html"), body);
  fs.writeFileSync(path.join(directory, "assets", "atlas-coverage.js"),
    read("volumes/01-structure-quantity-choice/proof-set-atlas-coverage.js").replace(/\r\n/g, "\n"));
  fs.writeFileSync(path.join(directory, "coverage.html"), renderCoverage({ catalog, ledger, esc, href, usage, ...captions }));
  const book = path.join(directory, "book.html");
  fs.writeFileSync(book, prepareCollectionBook(fs.readFileSync(book, "utf8").replace(/\r\n/g, "\n"), catalog, ledger.counts,
    usage, readerOrder(guides).casePages, esc));
}

if (require.main === module) render(path.resolve(process.argv[2]));

module.exports = { esc, title, label, disposition };
