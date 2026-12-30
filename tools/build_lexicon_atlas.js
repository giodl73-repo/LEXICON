"use strict";

// source: guides/atlas/collection.json and the candidate guides named there.
// Generated reading copies, backlinks and trace receipts are checked, never
// used as inputs to the comparisons.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { root, native, read, sha, digest, loadReference, compileGuide, operations, verifyNative } =
  require("./lexicon_atlas");

const { atlasUsage } = require("./lexicon_atlas_usage");

const folder = "guides/atlas";
const output = "target/lexicon-atlas";
const json = data => JSON.stringify(data, null, 2) + "\n";
const load = file => JSON.parse(read(file));
const label = id => id[0].toUpperCase() + id.slice(1).replaceAll("-", " ");
const clause = rule => [rule.observed, operations[rule.operation][3], rule.criterion, rule.unit || "—"];
const fmt = value => {
  if (value === null) return "**unknown**";
  if (Array.isArray(value)) return value.length ? value.join(", ") : "none found";
  return String(value);
};
function write(file, data) {
  const dest = path.join(root, file);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, data);
}

function renderGuide({ recipe, results }, catalog, usage) {
  const sense = ref => {
    const { title, owner } = catalog.senses.get(ref);
    return "[" + title + "](../../" + owner.file + ")";
  };
  const lines = [
    "# " + recipe.title, "",
    "[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `" + recipe.id + "`", "",
    "**For whom** · " + recipe.reader, "", recipe.method, "",
    "## Reuse the checks", "",
    "| Check | Input | Test | Criterion | Unit |", "|---|---|---|---|---|",
    ...recipe.checks.map(rule => "| " + [label(rule.id), ...clause(rule)].join(" | ") + " |"),
    "", "**Where to stop** · " + recipe.limit, "",
    "Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.", "",
  ];
  // Preserve the earlier editions' reading copies byte for byte.
  if (usage.waveOf.get(recipe.id) >= 4 && results.some(r => usage.transfers.has(r.item.id))) {
    const transfers = results.filter(r => usage.transfers.has(r.item.id));
    lines.push("**Try the same checks in another setting**", "",
      ...transfers.map(({ item }) => "- [" + item.question + "](#" + item.id + ")"), "");
  }
  for (const { item, base, revision } of results) {
    const change = item.revision;
    const before = base.checks.find(c => c.id === change.check);
    const after = revision.checks.find(c => c.id === change.check);
    const { initial, revised } = item.readings;
    const field = recipe.checks.find(c => c.id === change.check)[change.field];
    lines.push("## " + label(item.id), "", "**" + item.question + "**", "", item.observations, "",
      "| Competing reading | Initially | After the change |", "|---|---|---|",
      "| " + item.proposal + " | " + initial.proposal + " | " + revised.proposal + " |",
      "| " + item.rival + " | " + initial.rival + " | " + revised.rival + " |", "",
      "| Check | Observed | Required | Initial → revised |", "|---|---|---|---|");
    for (const c of base.checks) {
      lines.push("| " + label(c.id) + " | " + fmt(c.observed) + " | " + fmt(c.criterion) + " | " +
        c.outcome + (c.id === change.check ? " → " + after.outcome : " (unchanged)") + " |");
    }
    lines.push("", "**Why these senses matter**", "");
    for (const c of base.checks) lines.push("- " + label(c.id) + " · " + sense(c.sense) + " — " + c.reason);
    for (const ctx of item.context || []) lines.push("- Context · " + sense(ctx.sense) + " — " + ctx.reason);
    lines.push("", "**Initial reading** · " + item.judgment, "",
      "**Change one input** · " + change.evidence, "",
      "**" + field + "** · " + fmt(before[change.field]) + " → " + fmt(change.value) + ". " +
        "All other check inputs stay fixed.", "",
      "**Revised reading** · " + change.judgment, "",
      "Trace `" + base.query + "` (" + base.state + ") → `" + revision.query + "` (" + revision.state + ").", "");
  }
  lines.push("## Check the reasoning", "",
    "For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.", "",
    "Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.", "");
  return lines.join("\n");
}

function renderIndex(collection, guides) {
  const lines = [
    "# Lexicon Atlas", "",
    "Use 250 recipes to compare two readings of a question. In each of the 1,000 worked cases, change one input and see which checks move. All observations are synthetic. The underlying [Factor Tables](../../tables/LEXICON-CATALOG.md) own the definitions.", "",
    "Start with [road safety](who-is-counted.md#road-safety), transfer the checks to [program effectiveness](who-is-counted.md#program-effectiveness), then find their limit in [rule fairness](who-is-counted.md#rule-fairness).", "",
    "For Wave 2, compare [a waiting-time claim](align-the-care-clock.md#earlier-offer), [shared electricity reserves](stress-a-shared-power-budget.md#library-and-studio) and [what an exhibition catalog proves](follow-a-museum-object.md#second-stop). Follow a case back to the exact senses used in its checks.", "",
    "For Wave 3, try [a missing reservation](confirm-service-continuity.md#lost-seat), [the order of two events](confirm-service-continuity.md#closed-too-soon) and [a reply without a booking](confirm-service-continuity.md#booking-reply). The last case in each new guide transfers the question to earlier Tables. A comparison tests an input. A context note explains a connection without deciding the result.", "",
    "For Wave 4, ask [which part of a block printed the river](read-the-matrix.md#inked-ridge). Try the same checks on [a stamp in wax](read-the-matrix.md#wax-letter) or [a stencil on tiles](read-the-matrix.md#repeat-tile). The 60 new guides include 75 transfers. Every concept now has a direct test in at least one case.", "",
    "For Wave 5, [find the double booking](test-both-directions.md#desk-roster), [check a certificate](test-both-directions.md#color-certificate) and [reopen the visitor register](test-both-directions.md#visitor-register). In each case, ask who could be wrongly admitted or excluded. The 65 new recipes include 50 transfers.", "",
    "A selected reading has support for the stated purpose. A retained option stays plausible. A rejected reading fails on the stated evidence, an unresolved one needs information, and a reading outside a changed question is marked not applicable.", "",
  ];
  let n = 0;
  for (const section of collection.sections) {
    lines.push("## " + section.title, "");
    for (const id of section.guides) {
      const { recipe, results } = guides.get(id);
      lines.push(++n + ". [" + recipe.title + "](" + id + ".md)");
      for (const { item } of results) lines.push("    - [" + item.question + "](" + id + ".md#" + item.id + ")");
      lines.push("");
    }
  }
  return lines.join("\n");
}

function loadCollection(catalog) {
  const collection = load(folder + "/collection.json");
  assert.equal(collection.schema, "lexicon.atlas-collection.v1");
  const guides = new Map();
  const cases = new Set();
  const questions = new Set();
  const observations = new Set();
  for (const { title, guides: ids } of collection.sections) {
    assert(title && ids.length, "empty Atlas section");
    for (const id of ids) {
      assert(/^[a-z][a-z0-9-]+$/.test(id) && !guides.has(id), "invalid or repeated recipe id " + id);
      const file = folder + "/" + id + ".json";
      const { recipe, results } = compileGuide(load(file), catalog);
      assert.equal(recipe.id, id);
      for (const { item } of results) {
        assert(!cases.has(item.id), "duplicate case " + item.id);
        cases.add(item.id);
        assert(!questions.has(item.question), "duplicate question " + item.id);
        questions.add(item.question);
        assert(!observations.has(item.observations), "duplicate observation " + item.id);
        observations.add(item.observations);
      }
      guides.set(id, { recipe, results, file });
    }
  }
  assert.equal(collection.wave, 5);
  assert.equal(collection.sections.length, 44);
  assert.equal(guides.size, 250);
  assert.equal(cases.size, 1000);
  const actual = fs.readdirSync(path.join(root, folder)).filter(file =>
    file.endsWith(".json") && !["collection.json", "ledger.json"].includes(file)).sort();
  assert.deepEqual(actual, [...guides.keys()].map(id => id + ".json").sort(), "unregistered guide file");
  return { collection, guides };
}

function build(check) {
  const catalog = loadReference();
  const { collection, guides } = loadCollection(catalog);
  const usage = atlasUsage(catalog, guides);
  const matrix = new Map([...catalog.senses.keys()].map(ref => [ref, new Map()]));
  const entries = new Set();
  const emissions = new Map();
  const counts = { entries: catalog.entries.size, recipes: guides.size, cases: 0, traces: 0,
    complete: 0, incomplete: 0, pass: 0, fail: 0, unresolved: 0 };
  const ledger = {
    schema: "lexicon.atlas-ledger.v1", wave: collection.wave, maturity: "candidate",
    synthetic: true, pins: catalog.pins, collection: sha(read(folder + "/collection.json")),
    counts, guides: [],
  };
  const binary = process.env.LEXICON_BINARY ? path.resolve(process.env.LEXICON_BINARY) : native;
  assert(fs.existsSync(binary), "build the Lexicon CLI first with cargo build --locked");
  const nativeSha = sha(fs.readFileSync(binary));
  function verify(trace) {
    const name = "traces/" + trace.query + ".lexicon-query";
    write(output + "/" + name, trace.text);
    verifyNative(trace, output + "/" + name, binary);
    counts.traces++;
    counts[trace.state]++;
    const checks = {};
    for (const c of trace.checks) {
      counts[c.outcome]++;
      checks[c.id] = c.outcome;
    }
    return { query: trace.query, sha256: trace.sha256, evidence: trace.evidence, state: trace.state, checks };
  }
  for (const guide of guides.values()) {
    const { recipe, results, file } = guide;
    const copy = renderGuide(guide, catalog, usage);
    emissions.set(folder + "/" + recipe.id + ".md", copy);
    const receipt = { id: recipe.id, recipe: digest(recipe), source: sha(read(file)), reading: sha(copy), cases: [] };
    for (const { item, senses, base, revision } of results) {
      counts.cases++;
      for (const ref of senses) {
        const role = base.checks.find(c => c.sense === ref)?.id || "context";
        entries.add(catalog.senses.get(ref).owner.id);
        const row = matrix.get(ref);
        if (!row.has(recipe.id)) row.set(recipe.id, []);
        row.get(recipe.id).push(item.id + "/" + role);
      }
      receipt.cases.push({
        id: item.id, question: item.question, senses, changed: item.revision.check,
        initial: verify(base), revised: verify(revision),
      });
      if (recipe.id === "who-is-counted") {
        for (const trace of [base, revision]) emissions.set(folder + "/fixtures/" + trace.query + ".lexicon-query", trace.text);
      }
    }
    ledger.guides.push(receipt);
  }
  assert.equal(sha(fs.readFileSync(binary)), nativeSha, "native binary changed during replay");
  const added = [1, 2, 3, 4, 5].flatMap(wave =>
    load("reference/lexicon-collection-wave-" + wave + "-admissions-v1.json").entries);
  assert.equal(added.length, 867);
  for (const [id, owner] of usage.owners) assert(owner.tested, "no comparison for " + id);
  for (const record of added) assert(entries.has(record.id), "new entry without any case " + record.id);
  counts.entriesUsed = entries.size;
  counts.sensesUsed = [...matrix.values()].filter(m => m.size > 0).length;
  const coverage = [["sense", ...guides.keys()].join("\t")];
  for (const [ref, cells] of matrix) {
    coverage.push([ref, ...Array.from(guides.keys(), id => cells.get(id)?.join(",") || "-")].join("\t"));
  }
  emissions.set(folder + "/coverage.tsv", coverage.join("\n") + "\n");
  emissions.set(folder + "/INDEX.md", renderIndex(collection, guides));
  emissions.set(folder + "/ledger.json", json(ledger));
  for (const [file, body] of emissions) {
    if (check) {
      assert(fs.existsSync(path.join(root, file)) && read(file) === body, "stale Atlas output " + file);
    } else write(file, body);
  }
  write(output + "/replay.json", json({ ledger: sha(json(ledger)), native: nativeSha,
    ...catalog.pins, counts, node: process.version, platform: process.platform }));
  console.log("OK Lexicon Atlas", JSON.stringify(counts));
}

if (require.main === module) {
  assert(process.argv.slice(2).every(arg => arg === "--check"), "usage: node tools/build_lexicon_atlas.js [--check]");
  build(process.argv.includes("--check"));
}

module.exports = { loadCollection, clause };
