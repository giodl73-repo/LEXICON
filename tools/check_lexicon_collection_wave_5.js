"use strict";

// Collection-only checks. The full review-custody audit and historical
// reference-sidecar tests remain separate, required publishing controls.
const assert = require("node:assert/strict");
const path = require("node:path");
const { execFileSync } = require("node:child_process");
const { read, root, sha, loadReference } = require("./lexicon_atlas");
const { loadCollection } = require("./build_lexicon_atlas");
const { searchRecords } = require("../volumes/01-structure-quantity-choice/lexicon-search");

const wave = "context/waves/2026-08-21-funded-domain-gap-roadmap";
const volume = "volumes/01-structure-quantity-choice/LEXICON-COLLECTION-WAVE-5";
const base = wave + "/LEXICON-COLLECTION-WAVE-4-DEWEY";
const current = wave + "/LEXICON-COLLECTION-WAVE-5-DEWEY";
const added = wave + "/LEXICON-COLLECTION-WAVE-5-ADDITIONS";
const site = "target/proof-set-sim-82/";
const json = filename => JSON.parse(read(filename));
const proof = json(site + "manifest.json");
const records = json(site + "search-index.json");
const ledger = json("guides/atlas/ledger.json");
const catalog = loadReference();
const { guides, collection } = loadCollection(catalog);
const admissions = json("reference/lexicon-collection-wave-5-admissions-v1.json");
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
compare(79);
const earlier = [1, 2, 3, 4].map(n => json(`reference/lexicon-collection-wave-${n}-admissions-v1.json`));
assert.deepEqual(earlier.map(a => a.entries.length), [142, 175, 175, 175]);
const layers = [...earlier, admissions].map(a => new Set(a.entries.map(e => e.id)));
const previous = new Set(earlier.flatMap(a => a.entries.map(e => e.id)));
assert.equal(previous.size, 667);
assert([...previous].every(id => old.has(id)));
assert(read(admissions.admission_review).includes("Status: fixed point for internal candidate admission"));
assert.equal(fresh.size, 200);
assert.equal(old.size, 800);
assert.equal(catalog.senses.size, 5181);
assert.equal(proof.edition, "sim-82");
assert.equal(records.filter(r => !r.path.startsWith('volumes/01-structure-quantity-choice/reader/')).length, 1388);
assert.equal(records.length, 1388 + proof.applied_readings.count);
assert.equal(proof.applied_readings.indexed_records, records.length);
assert.equal(new Set(records.map(r => r.href)).size, records.length);
assert.equal(records.filter(r => r.recordClass === "canonical-entry").length, 1000);
exact(proof.selection_checks, { canonical_entries: 1000, canonical_views: 100, task_count: 968,
  missing_task_coverage_paths: 0, extra_task_coverage_paths: 0, missing_delta_paths: 0, extra_delta_paths: 0 });
exact(proof.site_checks, { atlas_pages: 1, atlas_coverage_pages: 1, atlas_recipes: 250, atlas_cases: 1000, atlas_traces: 2000,
  atlas_entries_used: 1000, atlas_ledger_sha256: sha(read("guides/atlas/ledger.json")),
  chapter_pages: 73, tables_index_letters: 24, missing_local_targets: 0,
  dictionary_sequence_canonical_entries: 1000, dictionary_book_print_canonical_tables: 1000,
  dictionary_book_print_provenance_sections: 1000, tables_index_pointer_entries: 270,
  reader_route_additional_records: 1066 });
exact(proof.rendering_checks, { repository_source_links: 136 });
assert.deepEqual(ledger.pins, catalog.pins);
exact(ledger.counts, { entries: 1000, recipes: 250, cases: 1000, traces: 2000, entriesUsed: 1000,
  sensesUsed: 2314, complete: 849, incomplete: 1151, pass: 2761, fail: 1124, unresolved: 131 });

const tasks = [...read(volume + "-TASKS.md").matchAll(/^\| (C5-\d{3}) \| (.+) \|\r?$/gm)];
const answers = [...read(volume + "-RUBRIC.md").matchAll(/^\| (C5-\d{3}) \| `([^`]+)` \| (.+) \|\r?$/gm)];
assert.equal(tasks.length, 200);
assert.equal(answers.length, 200);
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
assert.equal(citations.length, 463);
assert.equal(documents.size, 416);
assert.equal([...documents.values()].filter(s => s === "http-200").length, 396);
const cited = [];
const book = read(site + "book.html");
const assurance = read("reference/lexicon-assurance-v4.lexicon").split("\n");
const counts = Array(10).fill(0);
const positions = read(current + ".tsv").trimEnd().split(/\r?\n/).slice(1);
assert.equal(positions.length, 1000);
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
assert.deepEqual(counts, [100, 120, 55, 160, 70, 140, 155, 85, 55, 60]);
assert.equal(divisions.size, 68);
assert.deepEqual([...divisions].filter(d => !priorDivisions.has(d)).sort(),
  ["010", "640", "810", "820"]);

for (const [i, row] of admissions.entries.entries()) {
  const { id, source_sha256: expected } = row;
  const { file, senses, title } = catalog.entries.get(id);
  const text = read(file);
  assert.equal(sha(text), expected, id + " reviewed bytes");
  assert(assurance.includes(`review entry:${id} | ${expected} | ${admissions.admission_review} | fixed-point | ${admissions.date}`));
  assert.equal(senses.length, 5);
  assert(text.includes("**Worked example**"));
  assert(text.includes("The worked exercise is illustrative."));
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
  const task = "C5-" + String(i + 1).padStart(3, "0");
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
  // WebUtility.HtmlEncode emits numeric references for U+00A0 through U+00FF.
  const attribute = encoded.replace(/[\u00a0-\u00ff]/g, letter => "&#" + letter.charCodeAt(0) + ";");
  assert(book.includes(`data-print-table-title="${attribute}"`), "absent from print book " + file);
}

assert.deepEqual(cited, citations, "the bibliography must match every reviewed source");
assert.equal(urls.size, 416);

// Test the earlier prompts against the enlarged index as well.
const priorRanks = [];
for (const [i, { entries }] of earlier.entries()) {
  const name = volume.replace("-5", "-" + (i + 1));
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

const sections = collection.sections.slice(31);
const newGuides = new Set(sections.flatMap(s => s.guides));
assert.equal(collection.wave, 5);
assert.deepEqual(sections.map(s => [s.guides.length,
  s.guides.reduce((n, id) => n + guides.get(id).results.length, 0)]),
  [19, 19, 20, 18, 20, 20, 19, 19, 19, 19, 19, 18, 21].map(n => [5, n]));
assert.equal(newGuides.size, 65);
assert.equal([...newGuides].filter(id => guides.get(id).results.length === 5).length, 4);
const transferOwners = new Set();
const transferSenses = new Set();
const transferPairs = new Set();
const priorTests = new Set();
const firstTests = new Map();
const waveTwoUses = new Set();
const transferIds = new Set();
// Independent counts from the section commission and guide order.
const oldLocalCount = new Map(collection.sections.slice(21, 31).flatMap((s, i) =>
  s.guides.map((id, j) => [id, i >= 5 && j === 5 ? 2 : 3])));
const extendedGuides = new Set([15, 21, 30, 36, 65]);
const localCount = new Map([...newGuides].map((id, i) => [id, extendedGuides.has(i + 1) ? 4 : 3]));
const transferCount = new Map([...newGuides].map((id, i) => [id, i < 60 && (i + 1) % 4 === 0 ? 0 : 1]));
const priorUses = new Set();
const tested = new Set();
const matrix = new Map([...catalog.senses.keys()].map(ref => [ref, { tests: [], context: [] }]));
const testedLinks = new Set();
const layerOf = new Map(collection.sections.flatMap((s, i) =>
  s.guides.map(id => [id, i >= 31 ? 5 : i >= 21 ? 4 : i >= 13 ? 3 : i >= 7 ? 2 : 1])));
const used = new Set();
const page = read(site + "atlas.html");
const index = read(site + byPath.get("guides/atlas/INDEX.md").href);
const articles = new Map([...page.matchAll(/<article class="at-case" id="([\w-]+)"([\s\S]*?)<\/article>/g)]
  .map(m => [m[1], m[2]]));
assert.equal(articles.size, 1000);
for (const [recipe, { results }] of guides) {
  const guidePage = byPath.get("guides/atlas/" + recipe + ".md");
  assert.equal(guidePage.kind, "guide");
  const linked = read(site + guidePage.href);
  const bound = new Set();
  const next = newGuides.has(recipe);
  assert.equal(usage.waveOf.get(recipe), layerOf.get(recipe));
  const layerNumber = layerOf.get(recipe);
  const locals = new Set();
  // Infer the boundary independently of atlasUsage. Earlier transfers follow
  // all local cases, with one or two per guide depending on its commission.
  const split = next ? localCount.get(recipe) : layerNumber === 4
    ? oldLocalCount.get(recipe) : layerNumber === 3 ? results.length - 1 : results.length;
  const transfers = results.slice(split).map(r => r.item.id);
  if (next) {
    assert([3, 4, 5].includes(results.length));
    assert.equal(transfers.length, transferCount.get(recipe));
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
assert.equal(usage.transfers.size, 175);
assert.equal(transferIds.size, 50);
assert.equal(transferOwners.size, 85);
assert.equal(transferSenses.size, 93);
assert.equal(transferPairs.size, 50);
assert.equal(waveTwoUses.size, 394);
assert.deepEqual(priorUses, old);
assert.equal(priorTests.size, 800);
const recovered = new Set([...old].filter(id => !layers[3].has(id) && !layers[2].has(id) && !waveTwoUses.has(id)));
assert.equal(recovered.size, 56);
const promoted = new Set([...old].filter(id => !priorTests.has(id)));
assert.equal(promoted.size, 0);
const priorLedger = read(base.replace("DEWEY", "SENSES.tsv")).trimEnd().split(/\r?\n/).slice(1);
assert.deepEqual(new Set(priorLedger.map(line => line.split("\t")).filter(row => row[3] === "tested")
  .map(row => path.basename(row[1], ".md"))), priorTests);
assert.equal([...firstTests].filter(([id, n]) => n === 4 && !layers[3].has(id)).length, 82);
assert.equal(byEntry.size, 1000);
assert.equal(tested.size, 1000);
assert.equal(testedLinks.size, 1237);
assert.equal([...byEntry.values()].reduce((n, ids) => n + ids.size, 0), 2208);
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
assert.equal(seenRefs.size, 5181);
assert.deepEqual(roles, { tested: 1916, context: 398, unused: 2867 });
const advances = { context: 0, unused: 0 };
for (const line of priorLedger) {
  const [, , ref, status] = line.split("\t");
  if (roleOf(ref) === "tested" && status !== "tested") advances[status]++;
}
assert.deepEqual(advances, { context: 41, unused: 27 });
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
  assert(body.includes('data-reused="' + transferOwners.has(id) + '"'), id + " transfer ownership");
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
assert.equal((coverage.match(/class="cv-caption"/g) || []).length, 867);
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
  assert.equal(run("divisions", current + ".tsv").divisions.length, 68);
  assert.equal(diff.identity, "entry_path");
  assert.deepEqual(new Set(diff.added.map(c => path.basename(c.entry_path, ".md"))), fresh);
  assert.equal(diff.unchanged, 800);
  assert.deepEqual(diff.changed, []);
  assert.deepEqual(diff.removed, []);
  console.log("OK DEWEY project, stats, review, divisions and diff");
}
console.log("OK Wave 5", JSON.stringify({ ...ledger.counts, roles, transfers: usage.transfers.size,
  tested: tested.size, advances, transferOwners: transferOwners.size, recoveredInWave3: recovered.size, divisions: divisions.size, urls: urls.size,
  allTitlesFirst: positions.length, titlesFirst: fresh.size, promptsFirst: rankings.filter(r => r === 1).length,
  promptsTopThree: rankings.length, earlierTitlesFirst: previous.size,
  earlierPromptsFirst: priorRanks.filter(r => r === 1).length, earlierPromptsTopThree: priorRanks.length,
  backlinks: [...byEntry.values()].reduce((n, ids) => n + ids.size, 0) }));
