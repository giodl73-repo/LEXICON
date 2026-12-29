"use strict";

// Collection-only checks. The full review-custody audit and historical
// reference-sidecar tests remain separate, required publishing controls.
const assert = require("node:assert/strict");
const path = require("node:path");
const { execFileSync } = require("node:child_process");
const { read, root, sha, loadReference } = require("./lexicon_atlas");
const { loadCollection } = require("./build_lexicon_atlas");
const { searchRecords } = require("../volumes/01-structure-quantity-choice/proof-set-search-families");

// The earlier ledger and rendered proof form a single historical edition.
if (JSON.parse(read("guides/atlas/collection.json")).wave > 1) {
  require("./lexicon_wave_1_source").historical("check", process.argv.slice(2));
  return;
}

const wave = "context/waves/2026-08-21-funded-domain-gap-roadmap";
const volume = "volumes/01-structure-quantity-choice/LEXICON-COLLECTION-WAVE-1";
const base = wave + "/LEXICON-DEWEY-BASELINE";
const current = wave + "/LEXICON-COLLECTION-WAVE-1-DEWEY";
const added = wave + "/LEXICON-COLLECTION-WAVE-1-ADDITIONS";
const site = "target/proof-set-sim-76/";
const json = filename => JSON.parse(read(filename));
const proof = json(site + "manifest.json");
const records = json(site + "search-index.json");
const ledger = json("guides/atlas/ledger.json");
const catalog = loadReference();
const { guides } = loadCollection(catalog);
const admissions = json("reference/lexicon-collection-wave-1-admissions-v1.json");
const byPath = new Map(records.map(r => [r.path, r]));
const fresh = new Set(admissions.entries.map(entry => entry.id));
const old = new Set([...catalog.entries.keys()].filter(id => !fresh.has(id)));
const byEntry = new Map();
const exact = (obj, checks) => {
  for (const [key, value] of Object.entries(checks)) assert.equal(obj[key], value, key);
};

assert.equal(fresh.size, 142);
assert.equal(old.size, 133);
assert.equal(catalog.senses.size, 1556);
assert.equal(proof.edition, "sim-76");
assert.equal(records.length, 443);
assert.equal(new Set(records.map(r => r.href)).size, records.length);
assert.equal(records.filter(r => r.recordClass === "canonical-entry").length, 275);
exact(proof.selection_checks, { canonical_entries: 275, canonical_views: 100, task_count: 243,
  missing_task_coverage_paths: 0, extra_task_coverage_paths: 0, missing_delta_paths: 0, extra_delta_paths: 0 });
exact(proof.site_checks, { atlas_pages: 1, atlas_recipes: 30, atlas_cases: 100, atlas_traces: 200,
  atlas_entries_used: 194, atlas_ledger_sha256: sha(read("guides/atlas/ledger.json")),
  chapter_pages: 37, tables_index_letters: 22, missing_local_targets: 0,
  dictionary_sequence_canonical_entries: 275, dictionary_book_print_canonical_tables: 275,
  dictionary_book_print_provenance_sections: 275, tables_index_pointer_entries: 270,
  reader_route_additional_records: 341 });
exact(proof.rendering_checks, { repository_source_links: 136 });
assert.deepEqual(ledger.pins, catalog.pins);
exact(ledger.counts, { entries: 275, recipes: 30, cases: 100, traces: 200, entriesUsed: 194,
  sensesUsed: 282, complete: 84, incomplete: 116, pass: 299, fail: 89, unresolved: 28 });

const tasks = [...read(volume + "-TASKS.md").matchAll(/^\| (C1-\d{3}) \| (.+) \|\r?$/gm)];
const answers = [...read(volume + "-RUBRIC.md").matchAll(/^\| (C1-\d{3}) \| `([^`]+)` \| (.+) \|\r?$/gm)];
assert.equal(tasks.length, 142);
assert.equal(answers.length, 142);
const pages = new Set();
const urls = new Set();
const rankings = [];
const book = read(site + "book.html");
const assurance = read("reference/lexicon-assurance-v4.lexicon").split("\n");
const counts = Array(10).fill(0);
const positions = read(current + ".tsv").trimEnd().split(/\r?\n/).slice(1);
assert.equal(positions.length, 275);
const beforeRows = read(base + ".tsv").trimEnd().split(/\r?\n/).slice(1);
assert.equal(beforeRows.length, old.size);
for (const row of beforeRows) assert(positions.includes(row), "baseline placement changed");
const divisions = new Set();
for (const row of positions) {
  const [division, group, file, basis, title] = row.split("\t");
  assert.equal(group, division[0] + "00");
  assert.equal(basis, "entry-assessed");
  const canonical = catalog.entries.get(path.basename(file, ".md"));
  assert.equal(canonical?.title, title, "placement must use the reference title");
  assert.equal(byPath.get(file)?.recordClass, "canonical-entry");
  if (fresh.has(canonical.id)) assert.equal(byPath.get(file).title, title);
  counts[Number(group[0])]++;
  divisions.add(division);
  assert(!pages.has(file), "duplicate placement " + file);
  pages.add(file);
}
assert.deepEqual(counts, [24, 34, 21, 38, 17, 40, 27, 27, 22, 25]);
assert.equal(divisions.size, 44);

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
  const task = "C1-" + String(i + 1).padStart(3, "0");
  assert.equal(tasks[i][1], task);
  assert.equal(answers[i][1], task);
  assert.equal(answers[i][2], file);
  const rank = query => searchRecords(records, query, "entry", "").findIndex(r => r.path === file) + 1;
  assert.equal(rank(title), 1, id + " title");
  const questionRank = rank(tasks[i][2]);
  assert(questionRank > 0 && questionRank <= 3, id + " lookup prompt");
  rankings.push(questionRank);
  assert(book.includes(`id="tables__entries__${id}md__orientation"`), "missing book section " + file);
  assert(book.includes(`data-print-table-title="${title}"`), "absent from print book " + file);
}

const page = read(site + "atlas.html");
const index = read(site + byPath.get("guides/atlas/INDEX.md").href);
for (const [recipe, { results }] of guides) {
  const guidePage = byPath.get("guides/atlas/" + recipe + ".md");
  assert.equal(guidePage.kind, "guide");
  const linked = read(site + guidePage.href);
  const bound = new Set();
  for (const { item, senses, base: initial, revision } of results) {
    assert(index.includes(`${guidePage.href.slice("entries/".length)}#guides__atlas__${recipe}md__${item.id}"`));
    assert(page.includes(`id="${item.id}"`));
    assert(linked.includes(`href="../atlas.html#${item.id}"`));
    for (const t of [initial, revision]) assert(page.includes(t.sha256));
    for (const ref of senses) {
      const { owner } = catalog.senses.get(ref);
      if (!byEntry.has(owner.id)) byEntry.set(owner.id, new Set());
      byEntry.get(owner.id).add(item.id);
      bound.add(owner.id);
    }
  }
  assert([...bound].some(id => old.has(id)) && [...bound].some(id => fresh.has(id)), recipe + " must transfer across the collection boundary");
}
for (const { id, file } of catalog.entries.values()) {
  const html = read(site + byPath.get(file).href);
  const actual = new Set(Array.from(html.matchAll(/href="\.\.\/atlas\.html#([a-z0-9-]+)"/g), m => m[1]));
  assert.deepEqual(actual, byEntry.get(id) || new Set(), "wrong case backlinks " + id);
  if (fresh.has(id)) assert(actual.size, "missing case " + id);
}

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
  assert.equal(run("divisions", current + ".tsv").divisions.length, 44);
  assert.equal(diff.identity, "entry_path");
  assert.deepEqual(new Set(diff.added.map(c => path.basename(c.entry_path, ".md"))), fresh);
  assert.equal(diff.unchanged, 133);
  assert.deepEqual(diff.changed, []);
  assert.deepEqual(diff.removed, []);
  console.log("OK DEWEY project, stats, review, divisions and diff");
}
console.log("OK Wave 1", JSON.stringify({ ...ledger.counts, divisions: divisions.size, urls: urls.size,
  titlesFirst: fresh.size, promptsFirst: rankings.filter(r => r === 1).length,
  promptsTopThree: rankings.length, backlinks: [...byEntry.values()].reduce((n, ids) => n + ids.size, 0) }));
