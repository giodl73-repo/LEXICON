"use strict";

// A local Factor Guide check is a comparison of authored inputs. The Rust
// composition checker separately validates the resulting bounded trace.
const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");

const root = path.resolve(__dirname, "..");
const reference = "reference/lexicon-reference-v4.lexicon";
const relations = "reference/lexicon-relations-v2.lexicon";
const native = path.join(root, "target/debug", process.platform === "win32" ? "lexicon.exe" : "lexicon");
const read = file => fs.readFileSync(path.join(root, file), "utf8");
const sha = data => crypto.createHash("sha256").update(data).digest("hex");
const digest = value => sha(JSON.stringify(value));
const id = value => assert(typeof value === "string" && /^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(value), "invalid id " + value);
const distinct = (list, label) => assert.equal(new Set(list).size, list.length, "duplicate " + label);
const fields = (obj, required, optional = []) => {
  assert(obj && Object.getPrototypeOf(obj) === Object.prototype, "expected an object");
  for (const key of required) assert(Object.hasOwn(obj, key), "missing field " + key);
  for (const key of Object.keys(obj)) assert([...required, ...optional].includes(key), "unexpected field " + key);
};
function prose(value) {
  assert(typeof value === "string" && value && value.trim() === value && !/[\x00-\x1f|`<>]/.test(value),
    "expected one line of plain text, got " + JSON.stringify(value));
}

function loadReference() {
  const text = read(reference);
  const entries = new Map();
  const senses = new Map();
  let owner;
  for (const line of text.split("\n")) {
    const [key, title, domain, , file] = line.split(" | ");
    if (key.startsWith("entry ")) {
      owner = { id: key.slice(6), title, domain, file, senses: [] };
      entries.set(owner.id, owner);
    } else if (key.startsWith("sense ")) {
      const ref = "sense:" + owner.id + "/" + key.slice(6);
      senses.set(ref, { owner, title });
      owner.senses.push(ref);
    }
  }
  const rel = read(relations);
  const edge = rel.split("\n").find(s => s.startsWith("relation f3-inference-observation | "));
  assert(edge, "missing inference/observation edge");
  const [name, kind, inference, observation, scope, condition] = edge.split(" | ");
  assert.equal(kind, "derived-from");
  assert.equal(condition, "method=declared-inference-rule");
  // Include the native validator and its inputs in a portable engine pin.
  const files = ["Cargo.lock", "Cargo.toml", ...fs.readdirSync(path.join(root, "src"), { recursive: true })
    .filter(file => file.endsWith(".rs")).map(file => "src/" + file.replaceAll("\\", "/")).sort()];
  return {
    entries, senses, edge: { id: name.slice(9), inference, observation, scope },
    pins: {
      reference: sha(text), relations: sha(rel),
      engine: digest(files.map(file => [file, sha(read(file))])),
      evaluator: sha(read("tools/lexicon_atlas.js")),
    },
  };
}

const string = x => prose(x);
const set = x => {
  assert(Array.isArray(x), "expected a set of labels");
  x.forEach(string);
  distinct(x, "label in a set");
};
const number = x => assert(Number.isSafeInteger(x) && x >= 0, "expected a nonnegative safe integer");
const operations = {
  same: [string, string, (a, b) => a === b, "matches"],
  includes: [set, string, (a, b) => a.includes(b), "includes"],
  covers: [set, set, (a, b) => b.every(v => a.includes(v)), "covers every item in"],
  disjoint: [set, set, (a, b) => b.every(v => !a.includes(v)), "shares nothing with"],
  "at-least": [number, number, (a, b) => a >= b, "is at least"],
  "at-most": [number, number, (a, b) => a <= b, "is at most"],
  before: [number, number, (a, b) => a < b, "falls strictly before"],
};

function compare(rule, input) {
  const [left, right, test] = operations[rule.operation];
  const { observed, criterion } = input;
  // A missing operand must not hide an invalid value on the other side.
  if (observed !== null) left(observed);
  if (criterion !== null) right(criterion);
  if (right === set && criterion !== null) assert(criterion.length, "empty comparison set");
  if (observed === null || criterion === null) return "unresolved";
  return test(observed, criterion) ? "pass" : "fail";
}

function validateRecipe(recipe, catalog) {
  fields(recipe, ["id", "title", "reader", "method", "limit", "checks"], ["sharedObservation"]);
  id(recipe.id);
  [recipe.title, recipe.reader, recipe.method, recipe.limit].forEach(prose);
  assert(Array.isArray(recipe.checks) && recipe.checks.length >= 2, "need two or more checks");
  distinct(recipe.checks.map(c => c.id), "check id");
  if (Object.hasOwn(recipe, "sharedObservation")) {
    const shared = recipe.sharedObservation;
    assert(Array.isArray(shared) && shared.length === 2, "expected a pair of interval checks");
    assert.deepEqual(shared, recipe.checks.map(c => c.id), "expected both interval bounds");
    const [lower, upper] = recipe.checks;
    assert(lower.operation === "at-least" && ["before", "at-most"].includes(upper.operation) &&
      lower.unit === upper.unit, "incompatible interval checks");
  }
  for (const c of recipe.checks) {
    fields(c, ["id", "operation", "observed", "criterion", "senses"], ["unit"]);
    id(c.id);
    [c.observed, c.criterion].forEach(prose);
    assert(Object.hasOwn(operations, c.operation), "unknown operation " + c.operation);
    if (operations[c.operation][0] === number) prose(c.unit);
    else assert(!Object.hasOwn(c, "unit"), "unexpected numeric unit");
    assert(Array.isArray(c.senses) && c.senses.length, "no applicable senses for " + c.id);
    distinct(c.senses, "allowed sense");
    for (const ref of c.senses) assert(catalog.senses.has(ref), "unknown allowed sense " + ref);
  }
}

function runCase(recipe, item, catalog) {
  fields(item, ["id", "question", "observations", "proposal", "rival", "inputs", "judgment", "revision", "readings"], ["context"]);
  id(item.id);
  [item.question, item.observations, item.proposal, item.rival, item.judgment].forEach(prose);
  assert.notEqual(item.proposal, item.rival, "identical readings");
  fields(item.readings, ["initial", "revised"]);
  for (const stage of Object.values(item.readings)) {
    fields(stage, ["proposal", "rival"]);
    for (const disposition of Object.values(stage)) {
      assert(["selected", "retained-option", "rejected", "unresolved", "not-applicable"].includes(disposition),
        "invalid editorial disposition " + disposition);
    }
    assert(stage.proposal !== "selected" || stage.rival !== "selected", "two preferred readings");
  }
  const change = item.revision;
  fields(change, ["check", "field", "value", "evidence", "judgment"]);
  [change.evidence, change.judgment].forEach(prose);
  assert.notEqual(item.judgment, change.judgment, "unchanged judgment");
  fields(item.inputs, recipe.checks.map(c => c.id));
  assert(Object.hasOwn(item.inputs, change.check), "unknown revision check");
  assert(["observed", "criterion"].includes(change.field), "invalid revision field");
  const inputs = Object.values(item.inputs);
  for (const c of recipe.checks) {
    const binding = item.inputs[c.id];
    fields(binding, ["sense", "observed", "criterion", "reason"]);
    assert(c.senses.includes(binding.sense), "sense outside role " + c.id + ": " + binding.sense);
    prose(binding.reason);
  }
  const context = Object.hasOwn(item, "context") ? item.context : [];
  assert(Array.isArray(context), "expected list of context bindings");
  for (const note of context) {
    fields(note, ["sense", "reason"]);
    assert(catalog.senses.has(note.sense), "unresolved context sense " + note.sense);
    prose(note.reason);
  }
  const senses = [...inputs, ...context].map(b => b.sense).sort();
  distinct(senses, item.id + " sense binding");
  function evaluate(changed) {
    const bound = structuredClone(item.inputs);
    if (changed) bound[change.check][change.field] = change.value;
    const checks = recipe.checks.map(rule => ({
      id: rule.id, ...bound[rule.id], outcome: compare(rule, bound[rule.id]),
    }));
    if (recipe.sharedObservation) {
      const [lower, upper] = checks;
      assert.equal(lower.observed, upper.observed, "both bounds must use the same observation");
      if (lower.criterion !== null && upper.criterion !== null) {
        assert(lower.criterion <= upper.criterion, "reversed interval");
        if (recipe.checks[1].operation === "before") assert(lower.criterion < upper.criterion, "empty interval");
      }
    }
    const evidence = { question: item.question, observations: item.observations,
      proposal: item.proposal, rival: item.rival, inputs: bound, context };
    if (changed) evidence.change = change.evidence;
    return makeTrace(catalog, recipe, item, senses, checks, digest(evidence), changed);
  }
  const base = evaluate(false);
  const revision = evaluate(true);
  const affected = base.checks.filter((c, i) => c.outcome !== revision.checks[i].outcome).map(c => c.id);
  assert.deepEqual(affected, [change.check], "change must flip exactly the named check in " + item.id);
  return { item, senses, base, revision };
}

function makeTrace(catalog, recipe, item, senses, checks, evidence, changed) {
  const { pins, edge } = catalog;
  const query = item.id + (changed ? "-revised" : "-initial");
  const seeds = [edge.inference, ...senses].sort();
  const nodes = [
    ...seeds.map(s => s + " | required | 0 | seed | none"),
    edge.observation + " | required | 1 | relation:" + edge.id + " | " + edge.inference,
    edge.scope + " | evaluative | 1 | scope:" + edge.id + " | " + edge.inference,
  ].sort();
  const frontier = checks.filter(c => c.outcome !== "pass").map(c =>
    c.sense + " | " + (c.outcome === "fail" ? "incompatible-" : "missing-") + c.id).sort();
  const state = frontier.length ? "incomplete" : "complete";
  const rows = checks.map(c => c.id + " | constraint | " + c.sense + " | " + c.outcome).sort();
  const projection = [
    edge.inference + " | selected | retained", edge.observation + " | selected | retained",
    edge.scope + " | selected | omits-full-evidence-row-detail",
    ...senses.map(ref => {
      const check = checks.find(c => c.sense === ref);
      if (check?.outcome === "fail") return ref + " | rejected | incompatible-binding";
      if (check?.outcome === "unresolved") return ref + " | unresolved | missing-input";
      return ref + " | selected | omits-other-senses";
    }),
  ].sort();
  const work = seeds.length + nodes.length + 1 + frontier.length + checks.length + projection.length;
  const context = [
    "engine=h-" + pins.engine, "evaluator=h-" + pins.evaluator, "evidence=h-" + evidence,
    "method=declared-inference-rule", "recipe=h-" + digest(recipe), "source=synthetic",
  ];
  const lines = (tag, data) => data.map(v => tag + " " + v);
  const text = [
    "lexicon-composition-query-v2",
    "query " + query, "problem " + item.question,
    "source " + pins.reference + " | " + pins.relations,
    "context " + recipe.id + " | " + context.join(","),
    "policy direction=forward,follow=evaluative-required,stop=stable-identity",
    "budget depth=1,edges=1,nodes=" + nodes.length + ",work=" + work,
    ...lines("seed", seeds), ...lines("node", nodes), "edge " + edge.id,
    ...lines("frontier", frontier), ...lines("check", rows), ...lines("projection", projection),
    "state " + state, "end-query", "",
  ].join("\n");
  return { query, checks, state, evidence, text, sha256: sha(text) };
}

function compileGuide(guide, catalog) {
  fields(guide, ["schema", "recipe", "cases"]);
  assert.equal(guide.schema, "lexicon.atlas-guide.v1");
  const { recipe, cases } = guide;
  validateRecipe(recipe, catalog);
  assert(Array.isArray(cases) && cases.length >= 2, "need a transfer case");
  const results = cases.map(c => runCase(recipe, c, catalog));
  distinct(cases.map(c => c.id), "case id");
  const bindings = new Set(cases.map(c => recipe.checks.map(r => c.inputs[r.id].sense).join("|")));
  assert(bindings.size >= 2, "need different bindings for transfer");
  const traces = results.flatMap(r => [r.base, r.revision]);
  for (const role of recipe.checks) {
    for (const allowed of role.senses) {
      assert(cases.some(c => c.inputs[role.id].sense === allowed), "unexercised role binding " + allowed);
    }
  }
  assert(traces.some(t => t.state === "complete"), "missing in-scope test");
  assert(traces.some(t => t.checks.some(c => c.outcome === "fail")), "missing failed binding");
  return { recipe, results };
}

function verifyNative(trace, file, binary = native) {
  const report = execFileSync(binary, ["composition-query-check", file, reference, relations],
    { cwd: root, windowsHide: true, encoding: "utf8" });
  const pins = Object.fromEntries(report.trim().split(/\r?\n/).map(line => line.split("=")));
  assert.equal(pins.query, trace.query);
  assert.equal(pins.state, trace.state);
  assert.equal(pins.query_sha256, trace.sha256);
  assert.equal(pins.edges, "1");
  return pins;
}

module.exports = { root, reference, relations, native, read, sha, digest, loadReference,
  compare, compileGuide, operations, verifyNative };
