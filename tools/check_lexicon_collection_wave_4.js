"use strict";

// Collection-only checks. The full review-custody audit and historical
// reference-sidecar tests remain separate, required publishing controls.
const assert = require("node:assert/strict");
const path = require("node:path");
const { execFileSync } = require("node:child_process");
const { read, root, sha, loadReference } = require("./lexicon_atlas");
const { loadCollection } = require("./build_lexicon_atlas");
const { searchRecords } = require("../volumes/01-structure-quantity-choice/proof-set-search-families");

// Reproduce the previous collection with its own engine, ledger and projection.
if (JSON.parse(read("guides/atlas/collection.json")).wave > 4) {
  require("./lexicon_wave_1_source").historical("check", process.argv.slice(2), 79);
  return;
}

const wave = "context/waves/2026-08-21-funded-domain-gap-roadmap";
const volume = "volumes/01-structure-quantity-choice/LEXICON-COLLECTION-WAVE-4";
const base = wave + "/LEXICON-COLLECTION-WAVE-3-DEWEY";
const current = wave + "/LEXICON-COLLECTION-WAVE-4-DEWEY";
const added = wave + "/LEXICON-COLLECTION-WAVE-4-ADDITIONS";
const site = "target/proof-set-sim-79/";
const json = filename => JSON.parse(read(filename));
const proof = json(site + "manifest.json");
const records = json(site + "search-index.json");
const ledger = json("guides/atlas/ledger.json");
const catalog = loadReference();
const { guides, collection } = loadCollection(catalog);
const admissions = json("reference/lexicon-collection-wave-4-admissions-v1.json");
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
compare(78);
const earlier = [1, 2, 3].map(n => json(`reference/lexicon-collection-wave-${n}-admissions-v1.json`));
assert.deepEqual(earlier.map(a => a.entries.length), [142, 175, 175]);
const layers = [...earlier, admissions].map(a => new Set(a.entries.map(e => e.id)));
const previous = new Set(earlier.flatMap(a => a.entries.map(e => e.id)));
assert.equal(previous.size, 492);
assert([...previous].every(id => old.has(id)));
assert(read(admissions.admission_review).includes("Status: fixed point for internal candidate admission"));
assert.equal(fresh.size, 175);
assert.equal(old.size, 625);
assert.equal(catalog.senses.size, 4181);
assert.equal(proof.edition, "sim-79");
assert.equal(records.length, 1123);
assert.equal(new Set(records.map(r => r.href)).size, records.length);
assert.equal(records.filter(r => r.recordClass === "canonical-entry").length, 800);
exact(proof.selection_checks, { canonical_entries: 800, canonical_views: 100, task_count: 768,
  missing_task_coverage_paths: 0, extra_task_coverage_paths: 0, missing_delta_paths: 0, extra_delta_paths: 0 });
exact(proof.site_checks, { atlas_pages: 1, atlas_coverage_pages: 1, atlas_recipes: 185, atlas_cases: 750, atlas_traces: 1500,
  atlas_entries_used: 800, atlas_ledger_sha256: sha(read("guides/atlas/ledger.json")),
  chapter_pages: 63, tables_index_letters: 24, missing_local_targets: 0,
  dictionary_sequence_canonical_entries: 800, dictionary_book_print_canonical_tables: 800,
  dictionary_book_print_provenance_sections: 800, tables_index_pointer_entries: 270,
  reader_route_additional_records: 866 });
exact(proof.rendering_checks, { repository_source_links: 136 });
assert.deepEqual(ledger.pins, catalog.pins);
exact(ledger.counts, { entries: 800, recipes: 185, cases: 750, traces: 1500, entriesUsed: 800,
  sensesUsed: 1775, complete: 620, incomplete: 880, pass: 2034, fail: 890, unresolved: 92 });

const tasks = [...read(volume + "-TASKS.md").matchAll(/^\| (C4-\d{3}) \| (.+) \|\r?$/gm)];
const answers = [...read(volume + "-RUBRIC.md").matchAll(/^\| (C4-\d{3}) \| `([^`]+)` \| (.+) \|\r?$/gm)];
assert.equal(tasks.length, 175);
assert.equal(answers.length, 175);
const pages = new Set();
const urls = new Set();
const rankings = [];
const bibliography = read(current.replace("DEWEY", "SOURCES.tsv")).trimEnd().split(/\r?\n/);
assert.equal(bibliography.shift(), "entry_path\tlabel\turl\tlink_check");
const documents = new Map();
const citations = [];
for (const line of bibliography) {
  const [file, label, url, status] = line.split("\t");
  assert.equal(line.split("\t").length, 4);
  assert(["http-200", "web-record"].includes(status));
  const doc = url.split("#")[0];
  if (documents.has(doc)) assert.equal(documents.get(doc), status, doc);
  documents.set(doc, status);
  citations.push([file, label, url]);
}
assert.equal(citations.length, 487);
assert.equal(documents.size, 430);
assert.equal([...documents.values()].filter(s => s === "http-200").length, 367);
const cited = [];
const book = read(site + "book.html");
const assurance = read("reference/lexicon-assurance-v4.lexicon").split("\n");
const counts = Array(10).fill(0);
const positions = read(current + ".tsv").trimEnd().split(/\r?\n/).slice(1);
assert.equal(positions.length, 800);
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
assert.deepEqual(counts, [61, 79, 49, 152, 58, 99, 111, 82, 50, 59]);
assert.equal(divisions.size, 64);
assert.deepEqual([...divisions].filter(d => !priorDivisions.has(d)).sort(),
  ["090", "220", "230", "240", "270", "290", "490", "690", "710", "730", "920", "930"]);

for (const [i, row] of admissions.entries.entries()) {
  const { id, source_sha256: expected } = row;
  const { file, senses, title } = catalog.entries.get(id);
  const text = read(file);
  assert.equal(sha(text), expected, id + " reviewed bytes");
  assert(assurance.includes(`review entry:${id} | ${expected} | ${admissions.admission_review} | fixed-point | ${admissions.date}`));
  assert.equal(senses.length, 5);
  assert(text.includes("**Worked example**"));
  assert(text.includes("The example is synthetic."));
  const sources = [...text.matchAll(/^- \[(.+?)\]\((https:\/\/[^\s]+)\) · /gm)];
  assert(new Set(sources.map(m => m[2].split("#")[0])).size >= 2, id + " sources");
  for (const [, label, url] of sources) {
    assert.equal(new URL(url).protocol, "https:");
    urls.add(url);
    cited.push([file, label, url]);
  }
  const links = [...text.matchAll(/\]\(([a-z0-9-]+)\.md\)/g)].map(m => m[1]);
  const previous = new Set(links.filter(owner => old.has(owner)));
  assert(previous.size >= 2, id + " previous owners");
  assert(links.some(owner => owner !== id && fresh.has(owner)), id + " peer link");
  assert(positions.some(line => line.startsWith(row.division + "\t" + row.division[0] + "00\t" + file + "\t")), id + " division");
  const task = "C4-" + String(i + 1).padStart(3, "0");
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

assert.deepEqual(cited, citations, "the bibliography must match every reviewed source");
assert.equal(urls.size, 435);

// Test the earlier prompts against the enlarged index as well.
const priorRanks = [];
for (const [i, { entries }] of earlier.entries()) {
  const name = volume.replace("-4", "-" + (i + 1));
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

const sections = collection.sections.slice(21);
const newGuides = new Set(sections.flatMap(s => s.guides));
assert.equal(collection.wave, 4);
assert.deepEqual(sections.map(s => [s.guides.length,
  s.guides.reduce((n, id) => n + guides.get(id).results.length, 0)]),
  Array.from({ length: 10 }, () => [6, 25]));
assert.equal(newGuides.size, 60);
assert.equal([...newGuides].filter(id => guides.get(id).results.length === 4).length, 50);
const transferOwners = new Set();
const transferSenses = new Set();
const transferPairs = new Set();
const priorTests = new Set();
const firstTests = new Map();
const waveTwoUses = new Set();
const transferIds = new Set();
// The commission fixes the order of the local questions. In the final
// five sections the last recipe has two new Tables instead of three.
const localCount = new Map(sections.flatMap((s, i) =>
  s.guides.map((id, j) => [id, i >= 5 && j === 5 ? 2 : 3])));
const priorUses = new Set();
const tested = new Set();
const matrix = new Map([...catalog.senses.keys()].map(ref => [ref, { tests: [], context: [] }]));
const testedLinks = new Set();
const layerOf = new Map(collection.sections.flatMap((s, i) =>
  s.guides.map(id => [id, i >= 21 ? 4 : i >= 13 ? 3 : i >= 7 ? 2 : 1])));
const used = new Set();
const page = read(site + "atlas.html");
const index = read(site + byPath.get("guides/atlas/INDEX.md").href);
const articles = new Map([...page.matchAll(/<article class="at-case" id="([\w-]+)"([\s\S]*?)<\/article>/g)]
  .map(m => [m[1], m[2]]));
assert.equal(articles.size, 750);
for (const [recipe, { results }] of guides) {
  const guidePage = byPath.get("guides/atlas/" + recipe + ".md");
  assert.equal(guidePage.kind, "guide");
  const linked = read(site + guidePage.href);
  const bound = new Set();
  const next = newGuides.has(recipe);
  assert.equal(usage.waveOf.get(recipe), layerOf.get(recipe));
  const layerNumber = layerOf.get(recipe);
  const locals = new Set();
  const transfers = results.slice(next ? localCount.get(recipe) : layerNumber === 3 ? -1 : results.length)
    .map(r => r.item.id);
  if (next) {
    assert([4, 5].includes(results.length));
    assert([1, 2].includes(transfers.length));
    for (const id of transfers) {
      assert(read("guides/atlas/" + recipe + ".md").includes("](#" + id + ")"));
      assert(linked.includes('href="#guides__atlas__' + recipe + 'md__' + id + '"'));
    }
  }
  for (const { item, senses, base: initial, revision } of results) {
    assert(index.includes(`${guidePage.href.slice("entries/".length)}#guides__atlas__${recipe}md__${item.id}"`));
    const article = articles.get(item.id);
    assert(article, "absent case " + item.id);
    assert(linked.includes(`href="../atlas.html#${item.id}"`));
    for (const t of [initial, revision]) assert(article.includes(t.sha256));
    const inputs = Object.values(item.inputs).map(q => q.sense);
    const owners = new Set(inputs.map(ref => catalog.senses.get(ref).owner.id));
    const transfer = transfers.includes(item.id);
    assert.equal(usage.transfers.has(item.id), transfer, item.id + " transfer route");
    assert.deepEqual([...article.matchAll(/<a class="at-bridge" href="#([\w-]+)"/g)].map(m => m[1]),
      transfers.filter(id => id !== item.id), "missing transfer choice " + item.id);
    assert.equal(article.includes('<span class="at-bridge">'), transfer);
    if (transfer && next) {
      transferIds.add(item.id);
      transferPairs.add([...inputs].sort().join("|"));
      assert.equal(inputs.length, 2);
      assert.equal(item.context.length, 1);
      assert(locals.has(catalog.senses.get(item.context[0].sense).owner.id), item.id + " context outside recipe");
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
      locals.add(owner);
      assert(item.context.some(q => old.has(catalog.senses.get(q.sense).owner.id)), item.id + " earlier context");
    }
    for (const ref of senses) {
      const { owner } = catalog.senses.get(ref);
      assert(article.includes(`href="${byPath.get(owner.file).href}#lx-sense-${ref.split("/")[1]}"`), ref + " direct case link");
      if (layerNumber <= 2) waveTwoUses.add(owner.id);
      if (!next) priorUses.add(owner.id);
      if (inputs.includes(ref)) {
        if (!next) priorTests.add(owner.id);
        if (!firstTests.has(owner.id)) firstTests.set(owner.id, layerNumber);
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
assert.equal(usage.transfers.size, 125);
assert.equal(transferIds.size, 75);
assert.equal(transferOwners.size, 87);
assert.equal(transferSenses.size, 120);
assert.equal(transferPairs.size, 75);
assert.equal(waveTwoUses.size, 394);
assert.deepEqual(priorUses, old);
assert.equal(priorTests.size, 543);
const recovered = new Set([...old].filter(id => !layers[2].has(id) && !waveTwoUses.has(id)));
assert.equal(recovered.size, 56);
const promoted = new Set([...old].filter(id => !priorTests.has(id)));
assert.equal(promoted.size, 82);
const priorLedger = read(base.replace("DEWEY", "SENSES.tsv")).trimEnd().split(/\r?\n/).slice(1);
assert.deepEqual(new Set(priorLedger.map(line => line.split("\t")).filter(row => row[3] === "tested")
  .map(row => path.basename(row[1], ".md"))), priorTests);
for (const id of promoted) assert(transferOwners.has(id), "missing comparison " + id);
assert.equal(byEntry.size, 800);
assert.equal(tested.size, 800);
assert.equal(testedLinks.size, 937);
assert.equal([...byEntry.values()].reduce((n, ids) => n + ids.size, 0), 1658);
for (const { id, file } of catalog.entries.values()) {
  const html = read(site + byPath.get(file).href);
  const actual = new Set(Array.from(html.matchAll(/href="\.\.\/atlas\.html#([a-z0-9-]+)"/g), m => m[1]));
  assert.deepEqual(actual, byEntry.get(id) || new Set(), "wrong case backlinks " + id);
  const routes = [...html.matchAll(/<li><b>(Test|Context)<\/b> · <a href="\.\.\/atlas\.html#([a-z0-9-]+)"/g)];
  assert.equal(routes.length, actual.size, "untagged Table links " + id);
  for (const [, role, name] of routes) assert.equal(role, testedLinks.has(id + "/" + name) ? "Test" : "Context");
  const rows = [...html.matchAll(/<tr class="at-sense-row" id="lx-sense-([\w-]+)"[^>]*>([\s\S]*?)<\/tr>/g)];
  const refs = new Set(catalog.entries.get(id).senses);
  for (const [, key, row] of rows) {
    const ref = "sense:" + id + "/" + key;
    assert(refs.delete(ref), ref);
    assert.equal((row.match(/<td data-column=/g) || []).length, (row.match(/<td\b/g) || []).length, ref + " mobile labels");
    const { tests, context } = matrix.get(ref);
    const links = [...row.matchAll(/href="\.\.\/atlas\.html#([\w-]+)" title="[^"]+">(Test|Context)/g)];
    assert.deepEqual(links.map(m => [m[1], m[2]]),
      [...tests.map(cid => [cid, "Test"]), ...context.map(cid => [cid, "Context"])], ref);
  }
  assert.equal(refs.size, 0, "missing exact sense link for " + id);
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
assert.equal(seenRefs.size, 4181);
assert.deepEqual(roles, { tested: 1448, context: 327, unused: 2406 });
const coverage = read(site + "coverage.html");
const rowPattern = /<li data-division="(\d+)" data-new="(\w+)" data-used="(\w+)" data-wave="(\d)" data-tested="(\w+)" data-recovered="(\w+)" data-first-test="(\d)">([\s\S]*?)<\/li>/g;
const coverageRows = [...coverage.matchAll(rowPattern)];
assert.equal(coverageRows.length, positions.length);
const byHref = new Map(records.map(r => [r.href, r.path]));
const unseen = new Set(pages);
for (const [, division, recent, usedHere, layer, compared, firstUse, firstTest, body] of coverageRows) {
  const file = byHref.get(body.match(/href="([^"]+)" class="cv-title"/)[1]);
  assert(unseen.delete(file), "unknown or duplicate subject row " + file);
  const id = path.basename(file, ".md");
  assert.equal(divisionByPath.get(file), division);
  assert.equal(recent, String(fresh.has(id)));
  assert.equal(usedHere, String(byEntry.has(id)));
  assert.equal(Number(layer), layers.findIndex(s => s.has(id)) + 1);
  assert.equal(compared, String(tested.has(id)));
  assert.equal(firstUse, String(recovered.has(id)));
  assert.equal(Number(firstTest), firstTests.get(id));
  const shown = [...body.matchAll(/href="atlas\.html#([a-z0-9-]+)" data-use="(test|context)"/g)];
  assert.deepEqual(new Set(shown.map(m => m[1])), byEntry.get(id), "wrong subject links " + id);
  assert.equal(shown.length, byEntry.get(id).size);
  for (const [, name, use] of shown) assert.equal(use, testedLinks.has(id + "/" + name) ? "test" : "context");
  const displayed = [...body.matchAll(/<span data-role="([a-z]+)">(.*?)<\/span>/g)];
  const refs = catalog.entries.get(id).senses;
  assert.deepEqual(displayed.map(m => m[1]), refs.map(roleOf), "incorrect roles " + id);
  for (const [i, [, , snippet]] of displayed.entries()) {
    assert(snippet.includes(`href="${byPath.get(file).href}#lx-sense-${refs[i].split("/")[1]}"`));
    const { tests, context } = matrix.get(refs[i]);
    const links = [...snippet.matchAll(/href="atlas\.html#([\w-]+)" title="[^"]+">(Check|Note)/g)];
    assert.deepEqual(links.map(m => [m[1], m[2]]),
      [...tests.map(id => [id, "Check"]), ...context.map(id => [id, "Note"])], refs[i]);
  }
}
assert.equal(unseen.size, 0);
assert.equal((coverage.match(/class="cv-caption"/g) || []).length, 667);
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
  assert.equal(run("divisions", current + ".tsv").divisions.length, 64);
  assert.equal(diff.identity, "entry_path");
  assert.deepEqual(new Set(diff.added.map(c => path.basename(c.entry_path, ".md"))), fresh);
  assert.equal(diff.unchanged, 625);
  assert.deepEqual(diff.changed, []);
  assert.deepEqual(diff.removed, []);
  console.log("OK DEWEY project, stats, review, divisions and diff");
}
console.log("OK Wave 4", JSON.stringify({ ...ledger.counts, roles, transfers: usage.transfers.size,
  tested: tested.size, firstTests: promoted.size, recoveredInWave3: recovered.size, divisions: divisions.size, urls: urls.size,
  allTitlesFirst: positions.length, titlesFirst: fresh.size, promptsFirst: rankings.filter(r => r === 1).length,
  promptsTopThree: rankings.length, earlierTitlesFirst: previous.size,
  earlierPromptsFirst: priorRanks.filter(r => r === 1).length, earlierPromptsTopThree: priorRanks.length,
  backlinks: [...byEntry.values()].reduce((n, ids) => n + ids.size, 0) }));
