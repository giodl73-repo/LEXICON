"use strict";

// Collection-only checks. The full review-custody audit and historical
// reference-sidecar tests remain separate, required publishing controls.
const assert = require("node:assert/strict");
const path = require("node:path");
const { execFileSync } = require("node:child_process");
const { read, root, sha, loadReference } = require("./lexicon_atlas");
const { loadCollection } = require("./build_lexicon_atlas");
const { searchRecords } = require("../volumes/01-structure-quantity-choice/proof-set-search-families");

// A Wave 2 proof must be checked against the Wave 2 reference and guides.
if (JSON.parse(read("guides/atlas/collection.json")).wave > 2) {
  require("./lexicon_wave_1_source").historical("check", process.argv.slice(2), 77);
  return;
}

const wave = "context/waves/2026-08-21-funded-domain-gap-roadmap";
const volume = "volumes/01-structure-quantity-choice/LEXICON-COLLECTION-WAVE-2";
const base = wave + "/LEXICON-COLLECTION-WAVE-1-DEWEY";
const current = wave + "/LEXICON-COLLECTION-WAVE-2-DEWEY";
const added = wave + "/LEXICON-COLLECTION-WAVE-2-ADDITIONS";
const site = "target/proof-set-sim-77/";
const json = filename => JSON.parse(read(filename));
const proof = json(site + "manifest.json");
const records = json(site + "search-index.json");
const ledger = json("guides/atlas/ledger.json");
const catalog = loadReference();
const { guides, collection } = loadCollection(catalog);
const admissions = json("reference/lexicon-collection-wave-2-admissions-v1.json");
const byPath = new Map(records.map(r => [r.path, r]));
const fresh = new Set(admissions.entries.map(entry => entry.id));
const old = new Set([...catalog.entries.keys()].filter(id => !fresh.has(id)));
const byEntry = new Map();
const exact = (obj, checks) => {
  for (const [key, value] of Object.entries(checks)) assert.equal(obj[key], value, key);
};

require("./lexicon_wave_1_source").compare();
const firstAdmissions = json("reference/lexicon-collection-wave-1-admissions-v1.json");
const first = new Set(firstAdmissions.entries.map(e => e.id));
assert.equal(first.size, 142);
assert([...first].every(id => old.has(id)));
assert.equal(fresh.size, 175);
assert.equal(old.size, 275);
assert.equal(catalog.senses.size, 2431);
assert.equal(proof.edition, "sim-77");
assert.equal(records.length, 663);
assert.equal(new Set(records.map(r => r.href)).size, records.length);
assert.equal(records.filter(r => r.recordClass === "canonical-entry").length, 450);
exact(proof.selection_checks, { canonical_entries: 450, canonical_views: 100, task_count: 418,
  missing_task_coverage_paths: 0, extra_task_coverage_paths: 0, missing_delta_paths: 0, extra_delta_paths: 0 });
exact(proof.site_checks, { atlas_pages: 1, atlas_coverage_pages: 1, atlas_recipes: 75, atlas_cases: 275, atlas_traces: 550,
  atlas_entries_used: 394, atlas_ledger_sha256: sha(read("guides/atlas/ledger.json")),
  chapter_pages: 47, tables_index_letters: 24, missing_local_targets: 0,
  dictionary_sequence_canonical_entries: 450, dictionary_book_print_canonical_tables: 450,
  dictionary_book_print_provenance_sections: 450, tables_index_pointer_entries: 270,
  reader_route_additional_records: 516 });
exact(proof.rendering_checks, { repository_source_links: 136 });
assert.deepEqual(ledger.pins, catalog.pins);
exact(ledger.counts, { entries: 450, recipes: 75, cases: 275, traces: 550, entriesUsed: 394,
  sensesUsed: 734, complete: 214, incomplete: 336, pass: 740, fail: 333, unresolved: 43 });

const tasks = [...read(volume + "-TASKS.md").matchAll(/^\| (C2-\d{3}) \| (.+) \|\r?$/gm)];
const answers = [...read(volume + "-RUBRIC.md").matchAll(/^\| (C2-\d{3}) \| `([^`]+)` \| (.+) \|\r?$/gm)];
assert.equal(tasks.length, 175);
assert.equal(answers.length, 175);
const pages = new Set();
const urls = new Set();
const rankings = [];
const book = read(site + "book.html");
const assurance = read("reference/lexicon-assurance-v4.lexicon").split("\n");
const counts = Array(10).fill(0);
const positions = read(current + ".tsv").trimEnd().split(/\r?\n/).slice(1);
assert.equal(positions.length, 450);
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
assert.deepEqual(counts, [34, 40, 25, 54, 22, 90, 92, 34, 26, 33]);
assert.equal(divisions.size, 48);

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
  const task = "C2-" + String(i + 1).padStart(3, "0");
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

// Test the earlier prompts against the enlarged index as well.
const earlier = volume.replace("-2", "-1");
const earlierTasks = [...read(earlier + "-TASKS.md").matchAll(/^\| (C1-\d{3}) \| (.+) \|\r?$/gm)];
assert.equal(earlierTasks.length, first.size);
const priorRanks = [];
for (const [i, { id }] of firstAdmissions.entries.entries()) {
  const { file, title } = catalog.entries.get(id);
  const rank = query => searchRecords(records, query, "entry", "").findIndex(r => r.path === file) + 1;
  assert.equal(rank(title), 1, id + " earlier title");
  const position = rank(earlierTasks[i][2]);
  assert(position > 0 && position <= 3, id + " earlier prompt");
  priorRanks.push(position);
}

const sections = collection.sections.slice(7);
const newGuides = new Set(sections.flatMap(s => s.guides));
assert.deepEqual(sections.map(s => [s.guides.length,
  s.guides.reduce((n, id) => n + guides.get(id).results.length, 0)]),
[[8, 31], [7, 27], [8, 31], [8, 31], [9, 35], [5, 20]]);
assert.equal(newGuides.size, 45);
assert.equal([...newGuides].filter(id => guides.get(id).results.length === 4).length, 40);
const used = new Set();
const page = read(site + "atlas.html");
const index = read(site + byPath.get("guides/atlas/INDEX.md").href);
for (const [recipe, { results }] of guides) {
  const guidePage = byPath.get("guides/atlas/" + recipe + ".md");
  assert.equal(guidePage.kind, "guide");
  const linked = read(site + guidePage.href);
  const bound = new Set();
  const next = newGuides.has(recipe);
  if (next) assert([3, 4].includes(results.length));
  for (const { item, senses, base: initial, revision } of results) {
    assert(index.includes(`${guidePage.href.slice("entries/".length)}#guides__atlas__${recipe}md__${item.id}"`));
    assert(page.includes(`id="${item.id}"`));
    assert(linked.includes(`href="../atlas.html#${item.id}"`));
    for (const t of [initial, revision]) assert(page.includes(t.sha256));
    if (next) {
      const inputs = Object.values(item.inputs).map(q => catalog.senses.get(q.sense).owner.id);
      const owners = new Set(inputs);
      assert.equal(owners.size, 1, item.id + " primary owner");
      assert(inputs.length >= 2 && fresh.has(inputs[0]), item.id + " fresh bindings");
      assert(!used.has(inputs[0]), item.id + " repeated primary owner");
      used.add(inputs[0]);
      assert(item.context.some(q => old.has(catalog.senses.get(q.sense).owner.id)), item.id + " earlier context");
    }
    for (const ref of senses) {
      const { owner } = catalog.senses.get(ref);
      if (!byEntry.has(owner.id)) byEntry.set(owner.id, new Set());
      byEntry.get(owner.id).add(item.id);
      bound.add(owner.id);
    }
  }
  const layer = next ? fresh : first;
  assert([...bound].some(id => old.has(id) && !layer.has(id)) && [...bound].some(id => layer.has(id)),
    recipe + " must transfer across its collection boundary");
}
assert.deepEqual(used, fresh);
for (const { id, file } of catalog.entries.values()) {
  const html = read(site + byPath.get(file).href);
  const actual = new Set(Array.from(html.matchAll(/href="\.\.\/atlas\.html#([a-z0-9-]+)"/g), m => m[1]));
  assert.deepEqual(actual, byEntry.get(id) || new Set(), "wrong case backlinks " + id);
  if (fresh.has(id)) assert(actual.size, "missing case " + id);
}

const coverage = read(site + "coverage.html");
const rowPattern = /<li data-division="(\d+)" data-new="(true|false)" data-used="(true|false)">([\s\S]*?)<\/li>/g;
const coverageRows = [...coverage.matchAll(rowPattern)];
assert.equal(coverageRows.length, positions.length);
const byHref = new Map(records.map(r => [r.href, r.path]));
const unseen = new Set(pages);
for (const [, division, recent, usedHere, body] of coverageRows) {
  const file = byHref.get(body.match(/href="([^"]+)" class="cv-title"/)[1]);
  assert(unseen.delete(file), "unknown or duplicate subject row " + file);
  const id = path.basename(file, ".md");
  assert(positions.some(line => line.startsWith(division + "\t" + division[0] + "00\t" + file + "\t")));
  assert.equal(recent, String(fresh.has(id)));
  assert.equal(usedHere, String(byEntry.has(id)));
  const shown = [...body.matchAll(/href="atlas\.html#([a-z0-9-]+)"/g)].map(m => m[1]);
  assert.deepEqual(new Set(shown), byEntry.get(id) || new Set(), "wrong subject links " + id);
  assert.equal(shown.length, new Set(shown).size);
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
  assert.equal(run("divisions", current + ".tsv").divisions.length, 48);
  assert.equal(diff.identity, "entry_path");
  assert.deepEqual(new Set(diff.added.map(c => path.basename(c.entry_path, ".md"))), fresh);
  assert.equal(diff.unchanged, 275);
  assert.deepEqual(diff.changed, []);
  assert.deepEqual(diff.removed, []);
  console.log("OK DEWEY project, stats, review, divisions and diff");
}
console.log("OK Wave 2", JSON.stringify({ ...ledger.counts, divisions: divisions.size, urls: urls.size,
  titlesFirst: fresh.size, promptsFirst: rankings.filter(r => r === 1).length,
  promptsTopThree: rankings.length, earlierTitlesFirst: first.size,
  earlierPromptsFirst: priorRanks.filter(r => r === 1).length, earlierPromptsTopThree: priorRanks.length,
  backlinks: [...byEntry.values()].reduce((n, ids) => n + ids.size, 0) }));
