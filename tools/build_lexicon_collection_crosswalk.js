"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { root, loadReference, read } = require("./lexicon_atlas");

const wave = "context/waves/2026-08-21-funded-domain-gap-roadmap";
const base = wave + "/LEXICON-COLLECTION-WAVE-4-DEWEY";
const dest = wave + "/LEXICON-COLLECTION-WAVE-5";
const admissions = JSON.parse(read("reference/lexicon-collection-wave-5-admissions-v1.json"));
const snapshot = JSON.parse(read(base + ".meta.json"));
const catalog = loadReference();
const { entries, pins } = catalog;
const { guides } = require("./build_lexicon_atlas").loadCollection(catalog);
const usage = require("./lexicon_atlas_usage").atlasUsage(catalog, guides);
const [fields, ...rows] = read(base + ".tsv").trimEnd().split(/\r?\n/);
const byPath = new Map([...entries.values()].map(entry => [entry.file, entry]));
const placements = new Map();
function emit(file, body) {
  if (process.argv.includes("--check")) assert.equal(read(file), body, "stale crosswalk " + file);
  else fs.writeFileSync(path.join(root, file), body);
}
function assign(entry, division, group, basis) {
  assert(entry, "crosswalk entry missing");
  assert.equal(division[0] + "00", group);
  assert.match(division, /^\d\d0$/);
  assert(!placements.has(entry.id), "duplicate entry " + entry.id);
  placements.set(entry.id, [division, group, entry.file, basis, entry.title].join("\t"));
}
assert.equal(fields, "dewey_division\tdewey_class\tentry_path\tassignment_basis\ttitle");
assert.equal(rows.length, snapshot.declared_total);
for (const row of rows) {
  const [division, group, file, basis, title] = row.split("\t");
  const entry = byPath.get(file);
  assert.equal(entry?.title, title, "baseline owner drift " + file);
  assign(entry, division, group, basis);
}
const counts = Array(10).fill(0);
for (const item of admissions.entries) {
  assign(entries.get(item.id), item.division, item.division[0] + "00", "entry-assessed");
  counts[Number(item.division[0])]++;
}
assert.equal(placements.size, entries.size);
assert.equal(rows.length, 800);
assert.equal(entries.size, 1000);
assert.deepEqual(counts, [39, 41, 6, 8, 12, 41, 44, 3, 5, 1]);
const additions = ["class\tcount", ...counts.map((n, i) => i + "00\t" + n)];
const lines = [fields, ...Array.from(entries.keys(), id => placements.get(id))];
function meta(file, source, count, rules) {
  const data = { source, date: admissions.date, unit: snapshot.unit, inclusion_rules: rules, declared_total: count };
  emit(dest + file + ".meta.json", JSON.stringify(data, null, 2) + "\n");
}
emit(dest + "-ADDITIONS.tsv", additions.join("\n") + "\n");
meta("-ADDITIONS", admissions.contract, admissions.entries.length,
  "Assign each new governing question to one provisional primary division. Count each new owner once by its first digit.");
emit(dest + "-DEWEY.tsv", lines.join("\n") + "\n");
meta("-DEWEY", "Lexicon v4 reference sha256 " + pins.reference, entries.size,
  "One provisional primary placement per entry. Baseline retained by path plus the collection admissions. Alternate placements, cases and senses are excluded. Independent classification review remains open.");
// One row per scoped sense, including those without a worked example.
// Lists of case IDs keep tests and context discoverable independently.
const matrix = ["dewey_division\tentry_path\tsense_ref\tuse\ttested_cases\tcontext_cases"];
for (const { id, file, senses } of entries.values()) {
  const division = placements.get(id).slice(0, 3);
  for (const ref of senses) {
    const { tests, context } = usage.senses.get(ref);
    matrix.push([division, file, ref, usage.use(ref), tests.join(",") || "-", context.join(",") || "-"].join("\t"));
  }
}
assert.equal(matrix.length, catalog.senses.size + 1);
emit(dest + "-SENSES.tsv", matrix.join("\n") + "\n");

// Give every original commission a visible decision, neighbor and use.
function renderRegister() {
  const ledger = JSON.parse(read("guides/atlas/ledger.json"));
  assert.equal(ledger.pins.reference, pins.reference);
  const cases = new Map();
  for (const guide of ledger.guides) {
    for (const item of guide.cases) {
      for (const id of new Set(item.senses.map(ref => ref.split("/")[0].slice(6)))) {
        if (!cases.has(id)) cases.set(id, []);
        const role = usage.owners.get(id).links.get(item.id);
        const label = role.tests.length ? "Test" : "Context";
        cases.get(id).push(label + " [" + item.id + "](../../../guides/atlas/" + guide.id + ".md#" + item.id + ")");
      }
    }
  }
  const table = [
    "# Collection Wave 5 admission register", "",
    "All 200 commissions have a canonical owner at candidate maturity. The first two columns identify the entry and its lookup question. The next two record its boundary with neighboring entries. The final column separates comparisons from context. The [sense register](LEXICON-COLLECTION-WAVE-5-SENSES.tsv) lists every sense and its case IDs, including senses without a case. A dash means no case in that role. The [source inventory](LEXICON-COLLECTION-WAVE-5-SOURCES.tsv) lists the supporting citations and link checks.", "",
    "The primary divisions are editorial crosswalks. The [result review](LEXICON-COLLECTION-WAVE-5-RESULT.md) retains alternate interpretations and the distinction between checks and observed readers.", "",
  ];
  let previous;
  for (let i = 0; i < admissions.entries.length; i++) {
    const { id, division } = admissions.entries[i];
    const entry = entries.get(id);
    const text = read(entry.file);
    const group = division[0];
    if (previous !== group) {
      if (previous) table.push("");
      table.push("## " + group + "00", "",
        "| Task and division | Entry and question | Related owners | Stopping boundary | Cases |",
        "|---|---|---|---|---|");
      previous = group;
    }
    const question = /^\*\*(.+\?)\*\*$/m.exec(text)?.[1];
    const boundary = /## Dependencies and stopping boundary\n\n([^#]+?)\n\n##/.exec(text)?.[1].trim();
    const neighbors = [...text.matchAll(/\]\(([a-z0-9-]+)\.md\)/g)].map(m => m[1]);
    assert(question && boundary && neighbors.length >= 2 && cases.get(id)?.length, "incomplete register " + id);
    const link = key => "[" + key + "](../../../" + entries.get(key).file + ")";
    table.push("| C5-" + String(i + 1).padStart(3, "0") + " · " + division + " | [" + entry.title +
      "](../../../" + entry.file + ") — " + question + " | " + neighbors.map(link).join(", ") +
      " | " + boundary + " | " + cases.get(id).join(", ") + " |");
  }
  return table.join("\n") + "\n";
}
emit(dest + "-REGISTER.md", renderRegister());
console.log("OK baseline=%d added=%d total=%d classes=%s", rows.length, admissions.entries.length, entries.size, counts.join("/"));
