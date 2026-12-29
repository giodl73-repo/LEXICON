"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
const { test } = require("node:test");
const { read, root, reference, relations, native, loadReference, compare, compileGuide } =
  require("../tools/lexicon_atlas");
const { loadCollection } = require("../tools/build_lexicon_atlas");

const { atlasUsage, readerOrder } = require("../tools/lexicon_atlas_usage");
const atlas = "guides/atlas";
const catalog = loadReference();
const guide = id => JSON.parse(read(`${atlas}/${id}.json`));
const pilot = () => guide("who-is-counted");
const run = data => compileGuide(data, catalog).results;

test("three planned transfers and a missing denominator reproduce the checked traces", () => {
  const results = run(pilot());
  const states = results.map(r => [r.item.id, r.base.state, r.revision.state]);
  assert.deepEqual(states, [
    ["road-safety", "incomplete", "complete"],
    ["program-effectiveness", "incomplete", "incomplete"],
    ["rule-fairness", "incomplete", "complete"],
    ["missing-exposure", "incomplete", "complete"],
  ]);
  for (const result of results) {
    for (const trace of [result.base, result.revision]) {
      assert.equal(trace.text, read(`${atlas}/fixtures/${trace.query}.lexicon-query`));
    }
  }
  const [road, program, rule, exposure] = results;
  assert.equal(road.base.checks[0].outcome, "fail");
  assert.equal(program.revision.checks[0].outcome, "pass");
  assert.equal(program.revision.checks[3].outcome, "fail");
  assert.deepEqual(rule.base.checks.map(c => c.outcome), ["pass", "pass", "pass", "fail"]);
  assert.equal(exposure.base.checks[2].outcome, "unresolved");
  assert.match(exposure.base.text, /frontier sense:traffic-exposure\/crossing-exposure \| missing-base/);
});

test("an independent window failure survives the population repair", () => {
  const data = pilot();
  data.cases[0].inputs.window.observed = "May";
  const road = run(data)[0];
  assert.equal(road.revision.state, "incomplete");
  assert.match(road.revision.text, /incompatible-window/);
  assert.doesNotMatch(road.revision.text, /incompatible-reach/);
  assert.equal(road.revision.checks[1].outcome, "fail");
});

test("zero, unknown, and a small observed count remain distinct", () => {
  const base = pilot().recipe.checks.find(c => c.id === "base");
  const outcome = observed => compare(base, { observed, criterion: 1 });
  assert.deepEqual([0, null, 1].map(outcome), ["fail", "unresolved", "pass"]);
  assert.throws(() => outcome("1"), /integer/);
  assert.throws(() => outcome(1.5), /integer/);
});

test("the comparisons preserve direction, set semantics and interval endpoints", () => {
  for (const [operation, a, b, expected] of [
    ["covers", ["a", "b"], ["a"], "pass"], ["covers", ["a"], ["a", "b"], "fail"],
    ["covers", ["b", "a"], ["a", "b"], "pass"], ["covers", [], ["a"], "fail"],
    ["includes", ["view"], "view", "pass"], ["includes", ["overview"], "view", "fail"],
    ["same", "staff", "Staff", "fail"], ["same", "staff", "staff", "pass"],
    ["disjoint", [], ["closed"], "pass"], ["disjoint", ["A", "B"], ["B", "C"], "fail"],
    ["before", 12, 12, "fail"], ["before", 11, 12, "pass"], ["at-most", 12, 12, "pass"],
    ["at-most", 13, 12, "fail"], ["at-least", 12, 12, "pass"], ["at-least", 11, 12, "fail"],
  ]) {
    assert.equal(compare({ operation }, { observed: a, criterion: b }), expected, operation);
    assert.equal(compare({ operation }, { observed: null, criterion: b }), "unresolved");
    assert.equal(compare({ operation }, { observed: a, criterion: null }), "unresolved");
  }
});

test("invalid bindings are rejected before trace projection", () => {
  const mutations = JSON.parse(read(`${atlas}/fixtures/invalid-bindings.json`));
  assert.equal(mutations.length, 13);
  for (const fixture of mutations) {
    const data = guide(fixture.recipe);
    const fields = fixture.field.split(".");
    const last = fields.pop();
    const item = data.cases.find(c => c.id === fixture.id);
    const parent = fields.reduce((obj, key) => obj[key], item);
    assert(Object.hasOwn(parent, last));
    parent[last] = fixture.value;
    assert.throws(() => run(data), new RegExp(fixture.error), fixture.field);
  }
  const missing = pilot();
  delete missing.cases[1].inputs.window;
  assert.throws(() => run(missing), /missing field window/);
  const duplicate = pilot();
  duplicate.cases[1].id = duplicate.cases[0].id;
  assert.throws(() => run(duplicate), /duplicate case id/);
  const unknown = pilot();
  unknown.recipe.checks[0].senses.push("sense:archive/not-an-entry");
  assert.throws(() => run(unknown), /unknown allowed sense/);
  const extra = pilot();
  extra.cases[0].inputs.window.decision = "pass";
  assert.throws(() => run(extra), /unexpected field/);
});

test("changing a judgment cannot manufacture evidence or alter a query", () => {
  const data = pilot();
  const baseline = run(data)[0].base;
  data.cases[0].judgment = "An alternative editorial interpretation.";
  assert.equal(run(data)[0].base.text, baseline.text);
  data.cases[0].observations += " An additional reporting caveat applies.";
  const changed = run(data)[0].base;
  assert.notEqual(changed.evidence, baseline.evidence);
  assert.notEqual(changed.sha256, baseline.sha256);
  assert.deepEqual(changed.checks, baseline.checks);
});

test("each revised case changes exactly one operand without changing its graph", () => {
  const { guides } = loadCollection(catalog);
  const graph = text => text.split("\n").filter(l => /^(source|policy|seed|node|edge) /.test(l));
  let total = 0;
  for (const { recipe, results } of guides.values()) {
    for (const { item, base, revision } of results) {
      assert.notEqual(base.evidence, revision.evidence);
      assert.deepEqual(graph(base.text), graph(revision.text));
      const changed = [];
      for (const [i, c] of base.checks.entries()) {
        for (const field of ["observed", "criterion", "sense", "reason", "id"]) {
          if (JSON.stringify(c[field]) !== JSON.stringify(revision.checks[i][field])) changed.push([c.id, field]);
        }
        assert.equal(recipe.checks[i].id, c.id);
      }
      assert.deepEqual(changed, [[item.revision.check, item.revision.field]]);
      total++;
    }
  }
  assert.equal(total, 750);
});

test("transfers bind earlier senses and keep explanatory context outside the comparisons", () => {
  const { guides } = loadCollection(catalog);
  const usage = atlasUsage(catalog, guides);
  const { casePages } = readerOrder(guides);
  const booking = usage.owners.get("service-recovery");
  assert.equal(usage.transfers.size, 125);
  assert(usage.transfers.has("booking-reply"));
  assert(!usage.transfers.has("lost-seat"));
  assert.equal(casePages.get("lost-seat"), 637);
  assert.equal(casePages.get("booking-reply"), 640);
  assert.equal(booking.links.get("lost-seat").tests.length, 2);
  assert.deepEqual(booking.links.get("booking-reply").tests, []);
  assert.deepEqual(booking.links.get("booking-reply").context, ["sense:service-recovery/individual-redress"]);
  const contract = usage.owners.get("software-transaction-message-contract");
  assert.deepEqual(contract.links.get("booking-reply").tests, ["sense:software-transaction-message-contract/software-contract"]);
  assert.equal(usage.use("sense:voter-turnout/turnout-reference-round"), "unused");
  const register = guides.get("audit-the-count").results.at(-1);
  assert.equal(register.item.id, "club-register");
  assert.equal(register.revision.state, "incomplete");
  assert.deepEqual(register.revision.checks.map(c => c.outcome), ["pass", "fail"]);
});

test("each Table now supplies a test, including the ones previously used only for context", () => {
  const { guides } = loadCollection(catalog);
  const { owners, transfers, cases } = atlasUsage(catalog, guides);
  assert.equal(owners.size, 800);
  assert([...owners.values()].every(o => o.tested && o.firstTest >= o.firstUse));
  assert.equal([...owners.values()].filter(o => o.wave < 3 && o.firstUse === 3).length, 56);
  const promoted = [...owners.values()].filter(o => o.wave < 4 && o.firstTest === 4);
  assert.equal(promoted.length, 82);
  for (const o of promoted) {
    assert(o.firstUse < 4);
    assert([...o.links].some(([id, l]) => l.tests.length && transfers.has(id) && cases.get(id).wave === 4));
  }
  assert.equal([...transfers].filter(id => cases.get(id).wave === 4).length, 75);
  const { casePages } = readerOrder(guides);
  assert.equal(casePages.get("inked-ridge"), 642);
  assert.equal(casePages.get("service-flag"), 950);
  const matrix = guides.get("read-the-matrix").results;
  assert.deepEqual(matrix.filter(r => transfers.has(r.item.id)).map(r => r.item.id), ["wax-letter", "repeat-tile"]);
  const chalk = matrix.find(r => r.item.id === "chalk-margin");
  assert.equal(chalk.base.checks[1].outcome, "unresolved");
  assert.equal(chalk.revision.checks[1].outcome, "pass");
  const tolerance = guides.get("test-image-tolerance").results.find(r => r.item.id === "back-row");
  const target = t => t.checks.find(c => c.id === tolerance.item.revision.check);
  assert.equal(target(tolerance.base).observed, 3);
  assert.equal(target(tolerance.revision).observed, 3);
  assert.equal(target(tolerance.base).outcome, "pass");
  assert.equal(target(tolerance.revision).outcome, "fail");
});

test("a context label cannot substitute for evidence in a transfer", () => {
  const data = guide("confirm-service-continuity");
  const item = data.cases.at(-1);
  item.inputs.chain.sense = item.context[0].sense;
  assert.throws(() => run(data), /sense outside role/);
  const repeated = guide("audit-the-count");
  const last = repeated.cases.at(-1);
  last.context[0].sense = last.inputs.unit.sense;
  assert.throws(() => run(repeated), /sense binding/);
});

test("the native checker rejects tampered sources, sense references and completion", () => {
  const trace = run(pilot())[0].base.text;
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "lexicon-atlas-"));
  const file = path.join(tmp, "probe.lexicon-query");
  try {
    const invoke = text => {
      fs.writeFileSync(file, text);
      const result = spawnSync(process.env.LEXICON_BINARY || native,
        ["composition-query-check", file, reference, relations], { encoding: "utf8", cwd: root, windowsHide: true });
      assert.ifError(result.error);
      return result;
    };
    const control = invoke(trace);
    assert.equal(control.status, 0, control.stderr);
    for (const invalid of [
      trace.replace(catalog.pins.reference, "0".repeat(64)),
      trace.replace(catalog.pins.relations, "0".repeat(64)),
      trace.replaceAll("traffic-exposure/crossing-exposure", "traffic-exposure/crossing-fabrication"),
      trace.replace("state incomplete", "state complete"),
      trace.replace("edge f3-inference-observation", "edge fictional-relation"),
    ]) {
      assert.notEqual(invalid, trace);
      const result = invoke(invalid);
      assert.notEqual(result.status, 0, result.stdout);
      assert(result.stderr);
    }
  } finally {
    if (fs.existsSync(file)) fs.unlinkSync(file);
    fs.rmdirSync(tmp);
  }
});
