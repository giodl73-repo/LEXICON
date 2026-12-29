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
  assert.equal(total, 100);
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
