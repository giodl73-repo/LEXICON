"use strict";

// Collection-only checks. The full review-custody audit and historical
// reference-sidecar tests remain separate, required publishing controls.
const assert = require("node:assert/strict");
const path = require("node:path");
const { execFileSync } = require("node:child_process");
const { read, root, sha, loadReference } = require("./lexicon_atlas");
const { loadCollection } = require("./build_lexicon_atlas");
const { searchRecords } = require("../volumes/01-structure-quantity-choice/proof-set-search-families");

// Check the original guide sources and projections in the matching checkout.
if (JSON.parse(read("guides/atlas/collection.json")).wave > 3) {
  require("./lexicon_wave_1_source").historical("check", process.argv.slice(2), 78);
  return;
}

const wave = "context/waves/2026-08-21-funded-domain-gap-roadmap";
const volume = "volumes/01-structure-quantity-choice/LEXICON-COLLECTION-WAVE-3";
const base = wave + "/LEXICON-COLLECTION-WAVE-2-DEWEY";
const current = wave + "/LEXICON-COLLECTION-WAVE-3-DEWEY";
const added = wave + "/LEXICON-COLLECTION-WAVE-3-ADDITIONS";
const site = "target/proof-set-sim-78/";
const json = filename => JSON.parse(read(filename));
const proof = json(site + "manifest.json");
const records = json(site + "search-index.json");
const ledger = json("guides/atlas/ledger.json");
const catalog = loadReference();
const { guides, collection } = loadCollection(catalog);
const admissions = json("reference/lexicon-collection-wave-3-admissions-v1.json");
const byPath = new Map(records.map(r => [r.path, r]));
const fresh = new Set(admissions.entries.map(entry => entry.id));
const old = new Set([...catalog.entries.keys()].filter(id => !fresh.has(id)));
const byEntry = new Map();
const exact = (obj, checks) => {
  for (const [key, value] of Object.entries(checks)) assert.equal(obj[key], value, key);
};

const { compare } = require("./lexicon_wave_1_source");
const { atlasUsage } = require("./lexicon_atlas_usage");
const usage = atlasUsage(catalog, guides);
compare(76);
compare(77);
const earlier = [1, 2].map(n => json(`reference/lexicon-collection-wave-${n}-admissions-v1.json`));
assert.deepEqual(earlier.map(a => a.entries.length), [142, 175]);
const layers = [...earlier, admissions].map(a => new Set(a.entries.map(e => e.id)));
const previous = new Set(earlier.flatMap(a => a.entries.map(e => e.id)));
assert.equal(previous.size, 317);
assert([...previous].every(id => old.has(id)));
assert(read(admissions.admission_review).includes("Status: fixed point for internal candidate admission"));
assert.equal(fresh.size, 175);
assert.equal(old.size, 450);
assert.equal(catalog.senses.size, 3306);
assert.equal(proof.edition, "sim-78");
assert.equal(records.length, 888);
assert.equal(new Set(records.map(r => r.href)).size, records.length);
assert.equal(records.filter(r => r.recordClass === "canonical-entry").length, 625);
exact(proof.selection_checks, { canonical_entries: 625, canonical_views: 100, task_count: 593,
  missing_task_coverage_paths: 0, extra_task_coverage_paths: 0, missing_delta_paths: 0, extra_delta_paths: 0 });
exact(proof.site_checks, { atlas_pages: 1, atlas_coverage_pages: 1, atlas_recipes: 125, atlas_cases: 500, atlas_traces: 1000,
  atlas_entries_used: 625, atlas_ledger_sha256: sha(read("guides/atlas/ledger.json")),
  chapter_pages: 53, tables_index_letters: 24, missing_local_targets: 0,
  dictionary_sequence_canonical_entries: 625, dictionary_book_print_canonical_tables: 625,
  dictionary_book_print_provenance_sections: 625, tables_index_pointer_entries: 270,
  reader_route_additional_records: 691 });
exact(proof.rendering_checks, { repository_source_links: 136 });
assert.deepEqual(ledger.pins, catalog.pins);
exact(ledger.counts, { entries: 625, recipes: 125, cases: 500, traces: 1000, entriesUsed: 625,
  sensesUsed: 1267, complete: 402, incomplete: 598, pass: 1345, fail: 598, unresolved: 73 });

const tasks = [...read(volume + "-TASKS.md").matchAll(/^\| (C3-\d{3}) \| (.+) \|\r?$/gm)];
const answers = [...read(volume + "-RUBRIC.md").matchAll(/^\| (C3-\d{3}) \| `([^`]+)` \| (.+) \|\r?$/gm)];
assert.equal(tasks.length, 175);
assert.equal(answers.length, 175);
const pages = new Set();
const urls = new Set();
const rankings = [];
const book = read(site + "book.html");
const assurance = read("reference/lexicon-assurance-v4.lexicon").split("\n");
const counts = Array(10).fill(0);
const positions = read(current + ".tsv").trimEnd().split(/\r?\n/).slice(1);
assert.equal(positions.length, 625);
const beforeRows = read(base + ".tsv").trimEnd().split(/\r?\n/).slice(1);
assert.equal(beforeRows.length, old.size);
for (const row of beforeRows) assert(positions.includes(row), "baseline placement changed");
const divisions = new Set();
const priorDivisions = new Set(beforeRows.map(row => row.split("\t")[0]));
const divisionByPath = new Map();
for (const row of positions) {
  const [division, group, file, basis, title] = row.split("\t");
  assert.equal(group, division[0] + "00");
  assert.equal(basis, "entry-assessed");
  const canonical = catalog.entries.get(path.basename(file, ".md"));
  assert.equal(canonical?.title, title, "placement must use the reference title");
  assert.equal(byPath.get(file)?.recordClass, "canonical-entry");
  assert.equal(byPath.get(file).title, title, file + " index title");
  assert.equal(searchRecords(records, title, "entry", "")[0]?.path, file, "exact title " + title);
  counts[Number(group[0])]++;
  divisions.add(division);
  divisionByPath.set(file, division);
  assert(!pages.has(file), "duplicate placement " + file);
  pages.add(file);
}
assert.deepEqual(counts, [46, 72, 25, 147, 46, 93, 103, 34, 26, 33]);
assert.equal(divisions.size, 52);
assert.deepEqual([...divisions].filter(d => !priorDivisions.has(d)).sort(), ["380", "420", "440", "460"]);

for (const [i, row] of admissions.entries.entries()) {
  const { id, source_sha256: expected } = row;
  const { file, senses, title } = catalog.entries.get(id);
  const text = read(file);
  assert.equal(sha(text), expected, id + " reviewed bytes");
  assert(assurance.includes(`review entry:${id} | ${expected} | ${admissions.admission_review} | fixed-point | ${admissions.date}`));
  assert.equal(senses.length, 5);
  assert(text.includes("**Worked example**"));
  assert(text.includes("The example is synthetic."));
  const sources = [...text.matchAll(/\]\((https:\/\/[^)]+)\)/g)].map(m => m[1]);
  assert(new Set(sources).size >= 2, id + " sources");
  for (const url of sources) urls.add(new URL(url).href);
  const links = [...text.matchAll(/\]\(([a-z0-9-]+)\.md\)/g)].map(m => m[1]);
  const previous = new Set(links.filter(owner => old.has(owner)));
  assert(previous.size >= 2, id + " previous owners");
  assert(links.some(owner => owner !== id && fresh.has(owner)), id + " peer link");
  assert(positions.some(line => line.startsWith(row.division + "\t" + row.division[0] + "00\t" + file + "\t")), id + " division");
  const task = "C3-" + String(i + 1).padStart(3, "0");
  assert.equal(tasks[i][1], task);
  assert.equal(answers[i][1], task);
  assert.equal(answers[i][2], file);
  const rank = query => searchRecords(records, query, "entry", "").findIndex(r => r.path === file) + 1;
  const questionRank = rank(tasks[i][2]);
  assert(questionRank > 0 && questionRank <= 3, id + " lookup prompt");
  rankings.push(questionRank);
  assert(book.includes(`id="tables__entries__${id}md__orientation"`), "missing book section " + file);
  const encoded = title.replaceAll("&", "&amp;").replaceAll("'", "&#39;").replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  assert(book.includes(`data-print-table-title="${encoded}"`), "absent from print book " + file);
}

// Test the earlier prompts against the enlarged index as well.
const priorRanks = [];
for (const [i, { entries }] of earlier.entries()) {
  const name = volume.replace("-3", "-" + (i + 1));
  const prompts = [...read(name + "-TASKS.md").matchAll(/^\| (C\d-\d{3}) \| (.+) \|\r?$/gm)];
  assert.equal(prompts.length, entries.length);
  for (const [j, { id }] of entries.entries()) {
    const { file } = catalog.entries.get(id);
    const rank = query => searchRecords(records, query, "entry", "").findIndex(r => r.path === file) + 1;
    const position = rank(prompts[j][2]);
    assert(position > 0 && position <= 3, id + " earlier prompt");
    priorRanks.push(position);
  }
}

const sections = collection.sections.slice(13);
const newGuides = new Set(sections.flatMap(s => s.guides));
assert.equal(collection.wave, 3);
assert.deepEqual(sections.map(s => [s.guides.length,
  s.guides.reduce((n, id) => n + guides.get(id).results.length, 0)]),
[[6, 27], [6, 27], [7, 32], [7, 31], [7, 32], [6, 27], [6, 27], [5, 22]]);
assert.equal(newGuides.size, 50);
assert.equal([...newGuides].filter(id => guides.get(id).results.length === 4).length, 25);
const transferOwners = new Set();
const transferSenses = new Set();
const priorUses = new Set();
const tested = new Set();
const matrix = new Map([...catalog.senses.keys()].map(ref => [ref, { tests: [], context: [] }]));
const testedLinks = new Set();
const layerOf = new Map(collection.sections.flatMap((s, i) =>
  s.guides.map(id => [id, i >= 13 ? 3 : i >= 7 ? 2 : 1])));
const used = new Set();
const page = read(site + "atlas.html");
const index = read(site + byPath.get("guides/atlas/INDEX.md").href);
for (const [recipe, { results }] of guides) {
  const guidePage = byPath.get("guides/atlas/" + recipe + ".md");
  assert.equal(guidePage.kind, "guide");
  const linked = read(site + guidePage.href);
  const bound = new Set();
  const next = newGuides.has(recipe);
  assert.equal(usage.waveOf.get(recipe), layerOf.get(recipe));
  if (next) assert([4, 5].includes(results.length));
  for (const { item, senses, base: initial, revision } of results) {
    assert(index.includes(`${guidePage.href.slice("entries/".length)}#guides__atlas__${recipe}md__${item.id}"`));
    assert(page.includes(`id="${item.id}"`));
    assert(linked.includes(`href="../atlas.html#${item.id}"`));
    for (const t of [initial, revision]) assert(page.includes(t.sha256));
    const inputs = Object.values(item.inputs).map(q => q.sense);
    const owners = new Set(inputs.map(ref => catalog.senses.get(ref).owner.id));
    const transfer = next && item.id === results.at(-1).item.id;
    assert.equal(usage.transfers.has(item.id), transfer, item.id + " transfer route");
    if (transfer) {
      assert(owners.size >= 2 && [...owners].every(id => old.has(id)), item.id + " earlier comparisons");
      assert(item.context.some(q => fresh.has(catalog.senses.get(q.sense).owner.id)), item.id + " new context");
      for (const owner of owners) transferOwners.add(owner);
      for (const ref of inputs) transferSenses.add(ref);
    } else if (next) {
      assert.equal(owners.size, 1, item.id + " primary owner");
      const [owner] = owners;
      assert(new Set(inputs).size >= 2 && fresh.has(owner), item.id + " fresh bindings");
      assert(!used.has(owner), item.id + " repeated primary owner");
      used.add(owner);
      assert(item.context.some(q => old.has(catalog.senses.get(q.sense).owner.id)), item.id + " earlier context");
    }
    for (const ref of senses) {
      const { owner } = catalog.senses.get(ref);
      if (!next) priorUses.add(owner.id);
      if (inputs.includes(ref)) {
        tested.add(owner.id);
        matrix.get(ref).tests.push(item.id);
        testedLinks.add(owner.id + "/" + item.id);
      } else {
        matrix.get(ref).context.push(item.id);
      }
      if (!byEntry.has(owner.id)) byEntry.set(owner.id, new Set());
      byEntry.get(owner.id).add(item.id);
      bound.add(owner.id);
    }
  }
  const layer = layers[layerOf.get(recipe) - 1];
  assert([...bound].some(id => old.has(id) && !layer.has(id)) && [...bound].some(id => layer.has(id)),
    recipe + " must transfer across its collection boundary");
}
assert.deepEqual(used, fresh);
assert.equal(usage.transfers.size, 50);
assert.equal(transferOwners.size, 57);
assert.equal(transferSenses.size, 81);
assert.equal(priorUses.size, 394);
const recovered = new Set([...old].filter(id => !priorUses.has(id)));
assert.equal(recovered.size, 56);
for (const id of recovered) assert(transferOwners.has(id), "missing comparison " + id);
assert.equal(byEntry.size, 625);
assert.equal(tested.size, 543);
assert.equal(testedLinks.size, 612);
assert.equal([...byEntry.values()].reduce((n, ids) => n + ids.size, 0), 1083);
for (const { id, file } of catalog.entries.values()) {
  const html = read(site + byPath.get(file).href);
  const actual = new Set(Array.from(html.matchAll(/href="\.\.\/atlas\.html#([a-z0-9-]+)"/g), m => m[1]));
  assert.deepEqual(actual, byEntry.get(id) || new Set(), "wrong case backlinks " + id);
  if (fresh.has(id)) assert(actual.size, "missing case " + id);
}

// Reconstruct both role columns from the source operands independently
// of the renderer. A revision never counts as a second case.
const rows = read(current.replace("DEWEY", "SENSES.tsv")).trimEnd().split(/\r?\n/).slice(1);
const seenRefs = new Set();
const roles = { tested: 0, context: 0, unused: 0 };
const roleOf = ref => {
  const { tests, context } = matrix.get(ref);
  return tests.length ? "tested" : context.length ? "context" : "unused";
};
for (const row of rows) {
  const [division, file, ref, role, inputs, notes] = row.split("\t");
  assert(!seenRefs.has(ref) && catalog.senses.has(ref), ref);
  seenRefs.add(ref);
  assert.equal(divisionByPath.get(file), division);
  assert.equal(catalog.senses.get(ref).owner.file, file);
  assert.equal(role, roleOf(ref));
  roles[role]++;
  const { tests, context } = matrix.get(ref);
  assert.equal(inputs, tests.join(",") || "-", ref);
  assert.equal(notes, context.join(",") || "-", ref);
}
assert.equal(seenRefs.size, 3306);
assert.deepEqual(roles, { tested: 979, context: 288, unused: 2039 });
const coverage = read(site + "coverage.html");
const rowPattern = /<li data-division="(\d+)" data-new="(\w+)" data-used="(\w+)" data-wave="(\d)" data-tested="(\w+)" data-recovered="(\w+)">([\s\S]*?)<\/li>/g;
const coverageRows = [...coverage.matchAll(rowPattern)];
assert.equal(coverageRows.length, positions.length);
const byHref = new Map(records.map(r => [r.href, r.path]));
const unseen = new Set(pages);
for (const [, division, recent, usedHere, layer, compared, firstUse, body] of coverageRows) {
  const file = byHref.get(body.match(/href="([^"]+)" class="cv-title"/)[1]);
  assert(unseen.delete(file), "unknown or duplicate subject row " + file);
  const id = path.basename(file, ".md");
  assert.equal(divisionByPath.get(file), division);
  assert.equal(recent, String(fresh.has(id)));
  assert.equal(usedHere, String(byEntry.has(id)));
  assert.equal(Number(layer), layers.findIndex(s => s.has(id)) + 1);
  assert.equal(compared, String(tested.has(id)));
  assert.equal(firstUse, String(recovered.has(id)));
  const shown = [...body.matchAll(/href="atlas\.html#([a-z0-9-]+)" data-use="(test|context)"/g)];
  assert.deepEqual(new Set(shown.map(m => m[1])), byEntry.get(id), "wrong subject links " + id);
  assert.equal(shown.length, byEntry.get(id).size);
  for (const [, name, use] of shown) assert.equal(use, testedLinks.has(id + "/" + name) ? "test" : "context");
  const displayed = [...body.matchAll(/<span data-role="([a-z]+)"/g)].map(m => m[1]);
  assert.deepEqual(displayed, catalog.entries.get(id).senses.map(roleOf), "incorrect roles " + id);
}
assert.equal(unseen.size, 0);
const dewey = process.argv.indexOf("--dewey");
if (dewey !== -1) {
  const cli = path.resolve(process.argv[dewey + 1]);
  const run = (...args) => JSON.parse(execFileSync(cli, [...args, "--json"], { cwd: root, windowsHide: true, encoding: "utf8" }));
  const projected = run("project", base + ".tsv", added + ".tsv", "--catalog-meta", base + ".meta.json", "--other-meta", added + ".meta.json");
  const stats = run("stats", current + ".tsv", "--catalog-meta", current + ".meta.json");
  const diff = run("diff", base + ".tsv", current + ".tsv");
  assert.deepEqual(projected.classes.map(c => c.projected_count), counts);
  assert.deepEqual(stats.classes.map(c => c.entries), counts);
  assert.deepEqual([...projected.findings, ...stats.findings], []);
  assert.deepEqual(run("review", current + ".tsv").entries, []);
  assert.equal(run("divisions", current + ".tsv").divisions.length, 52);
  assert.equal(diff.identity, "entry_path");
  assert.deepEqual(new Set(diff.added.map(c => path.basename(c.entry_path, ".md"))), fresh);
  assert.equal(diff.unchanged, 450);
  assert.deepEqual(diff.changed, []);
  assert.deepEqual(diff.removed, []);
  console.log("OK DEWEY project, stats, review, divisions and diff");
}
console.log("OK Wave 3", JSON.stringify({ ...ledger.counts, roles, transfers: usage.transfers.size,
  tested: tested.size, recovered: recovered.size, divisions: divisions.size, urls: urls.size,
  allTitlesFirst: positions.length, titlesFirst: fresh.size, promptsFirst: rankings.filter(r => r === 1).length,
  promptsTopThree: rankings.length, earlierTitlesFirst: previous.size,
  earlierPromptsFirst: priorRanks.filter(r => r === 1).length, earlierPromptsTopThree: priorRanks.length,
  backlinks: [...byEntry.values()].reduce((n, ids) => n + ids.size, 0) }));
