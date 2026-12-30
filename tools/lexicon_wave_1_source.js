"use strict";

// Keep the original module path and no-argument command for existing users.
// Each earlier edition has its own ledger and reference digest.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");
const { root, read, sha } = require("./lexicon_atlas");

const editions = new Map([
  [76, {
    previous: "e7a8b4d63681a88bc2624251b8eaf4664b1faed6",
    ledgerDigest: "e00777bd00493ac0ad77084dfbc56046e2dbbf754f3973007188ce1bec12f18f",
    wave: 1, traces: 200,
  }],
  [77, {
    previous: "2f09491ea9254ce6c4e5026c0371beca79450975",
    ledgerDigest: "a5dc32e656bd79293d99de8011aee33012ec8faa21694265e6a95d196d4820f0",
    wave: 2, traces: 550,
  }],
  [78, {
    previous: "aea7f7fd8e8af52bbe62ce0c4e5deffd2c11e3e7",
    ledgerDigest: "bc3c84f31f0886d90673bcceba9b92efcb64b643831eea90e17bee573924bc88",
    wave: 3, traces: 1000,
  }],
  [79, {
    previous: "87f8e5f084dfb51260e368470a590176a59411a8",
    ledgerDigest: "b98651c3cfd6f0c7eb6c6e3c27073ea09b8567988545a30b85ce33156b7dc79e",
    wave: 4, traces: 1500,
  }],
]);
function editionFor(number) {
  // The two Reader projections share the Wave 4 corpus and receipts.
  const source = [80, 81].includes(number) ? 79 : number;
  assert(editions.has(source), "expected a historical edition from 76 through 81");
  return editions.get(source);
}
const git = (...args) => execFileSync("git", args, {
  cwd: root, encoding: "utf8", windowsHide: true, maxBuffer: 16 * 1024 * 1024,
});

function compare(edition = 76, restore) {
  const { previous, ledgerDigest, wave, traces } = editionFor(edition);
  const source = git("show", previous + ":guides/atlas/ledger.json");
  assert.equal(sha(source), ledgerDigest);
  const first = JSON.parse(source);
  const second = JSON.parse(read("guides/atlas/ledger.json"));
  assert.equal(first.wave, wave);
  assert.equal(second.wave, 5);
  const { reference: before, ...priorPins } = first.pins;
  const { reference: after, ...pins } = second.pins;
  assert.notEqual(before, after);
  assert.deepEqual(pins, priorPins);
  const old = first.guides;
  const replay = second.guides.slice(0, old.length);
  let compared = 0;
  // Reconstruct each earlier trace byte for byte by substituting only its
  // original reference line. Any other change must fail the original hash.
  for (const [i, guide] of replay.entries()) {
    for (const [j, item] of guide.cases.entries()) {
      for (const stage of ["initial", "revised"]) {
        const trace = item[stage];
        const bytes = read("target/lexicon-atlas/traces/" + trace.query + ".lexicon-query");
        assert.equal(sha(bytes), trace.sha256);
        const original = bytes.replace("\nsource " + after + " | ", "\nsource " + before + " | ");
        assert.notEqual(original, bytes);
        assert.equal(sha(original), old[i].cases[j][stage].sha256, trace.query);
        if (restore) restore(trace.query, original);
        trace.sha256 = sha(original);
        compared++;
      }
    }
  }
  // Covers reason and case text through the guide source hashes, as well as
  // every sense binding, recipe, evidence hash, check and outcome.
  assert.deepEqual(replay, old);
  assert.equal(compared, traces);
  console.log("OK Wave " + wave + " continuity", JSON.stringify({ previous, ledgerDigest, before, after, compared }));
}

function historical(action, args = [], edition = 76) {
  const { previous, wave } = editionFor(edition);
  const name = "sim-" + edition;
  args = [...args];
  assert(["render", "check"].includes(action));
  assert(action === "render" || edition <= 79, "use the dedicated checks for Reader experiments");
  const target = path.join(root, "target");
  fs.mkdirSync(target, { recursive: true });
  const tree = fs.mkdtempSync(path.join(target, name + "-"));
  git("worktree", "add", "-q", "--detach", tree, previous);
  try {
    const run = (program, argv) => execFileSync(program, argv, {
      cwd: tree, stdio: "inherit", windowsHide: true,
    });
    const site = "target/proof-set-" + name;
    if (action === "render") {
      const output = path.relative(tree, path.resolve(root, args[0] || site));
      run("pwsh", ["-NoProfile", "-File", "tools/render_proof_set.ps1",
        "-Edition", name, "-OutputDirectory", output]);
    } else {
      const index = args.indexOf("--dewey");
      if (index !== -1) args[index + 1] = path.resolve(root, args[index + 1]);
      fs.cpSync(path.join(root, site), path.join(tree, site), { recursive: true });
      // Later checkers also reconstruct previous editions. Supply the original
      // trace bytes after verifying them against the pinned historical ledger.
      if (wave >= 2) {
        const dir = path.join(tree, "target", "lexicon-atlas", "traces");
        fs.mkdirSync(dir, { recursive: true });
        compare(edition, (id, bytes) => {
          assert.match(id, /^[a-z][a-z0-9-]*$/);
          fs.writeFileSync(path.join(dir, id + ".lexicon-query"), bytes);
        });
      }
      run(process.execPath, ["tools/check_lexicon_collection_wave_" + wave + ".js", ...args]);
    }
  } finally {
    // Only remove the clean, newly created historical checkout. Git refuses
    // removal if anything outside the ignored proof output changed there.
    assert.equal(path.dirname(fs.realpathSync(tree)), fs.realpathSync(target));
    assert.equal(git("-C", tree, "rev-parse", "HEAD").trim(), previous);
    git("worktree", "remove", tree);
  }
}

if (require.main === module) {
  const [action = "compare", ...args] = process.argv.slice(2);
  const edition = /^sim-\d+$/.test(args[0]) ? Number(args.shift().slice(4)) : 76;
  if (action === "compare") compare(edition);
  else historical(action, args, edition);
}
module.exports = { compare, historical };
