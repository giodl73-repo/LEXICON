"use strict";

// The Wave 1 Atlas used a different reference digest. Reproducing sim-76
// requires its own source tree, even when the user is browsing Wave 2.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");
const { root, read, sha } = require("./lexicon_atlas");

const previous = "e7a8b4d63681a88bc2624251b8eaf4664b1faed6";
const ledgerDigest = "e00777bd00493ac0ad77084dfbc56046e2dbbf754f3973007188ce1bec12f18f";
const git = (...args) => execFileSync("git", args, {
  cwd: root, encoding: "utf8", windowsHide: true, maxBuffer: 16 * 1024 * 1024,
});

function compare() {
  const source = git("show", previous + ":guides/atlas/ledger.json");
  assert.equal(sha(source), ledgerDigest);
  const first = JSON.parse(source);
  const second = JSON.parse(read("guides/atlas/ledger.json"));
  assert.equal(first.wave, 1);
  assert.equal(second.wave, 2);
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
        trace.sha256 = sha(original);
        compared++;
      }
    }
  }
  // Covers reason and case text through the guide source hashes, as well as
  // every sense binding, recipe, evidence hash, check and outcome.
  assert.deepEqual(replay, old);
  assert.equal(compared, 200);
  console.log("OK Wave 1 continuity", JSON.stringify({ previous, ledgerDigest, before, after, compared }));
}

function historical(action, args = []) {
  assert(["render", "check"].includes(action));
  const target = path.join(root, "target");
  fs.mkdirSync(target, { recursive: true });
  const tree = fs.mkdtempSync(path.join(target, "sim76-"));
  git("worktree", "add", "-q", "--detach", tree, previous);
  try {
    const run = (program, argv) => execFileSync(program, argv, {
      cwd: tree, stdio: "inherit", windowsHide: true,
    });
    const site = "target/proof-set-sim-76";
    if (action === "render") {
      const output = path.relative(tree, path.resolve(root, args[0] || site));
      run("pwsh", ["-NoProfile", "-File", "tools/render_proof_set.ps1",
        "-Edition", "sim-76", "-OutputDirectory", output]);
    } else {
      const index = args.indexOf("--dewey");
      if (index !== -1) args[index + 1] = path.resolve(root, args[index + 1]);
      fs.cpSync(path.join(root, site), path.join(tree, site), { recursive: true });
      run(process.execPath, ["tools/check_lexicon_collection_wave_1.js", ...args]);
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
  if (action === "compare") compare();
  else historical(action, args);
}
module.exports = { compare, historical };
