"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const {spawnSync} = require("node:child_process");
const {test} = require("node:test");

// Execute the production fragment with each physical newline convention.
// A script can load a healthy index while a missing select silently disables the UI.
const renderer = fs.readFileSync(path.join(__dirname, "../tools/render_proof_set.ps1"), "utf8");
const start = renderer.indexOf("    $searchShell = @'");
const end = renderer.indexOf("    $htmlText = $htmlText.Replace('</head>'", start);
assert(start > 0 && end > start);
const fragment = renderer.slice(start, end);
function render(source, eol, edition) {
  const script = [
    '$ErrorActionPreference = "Stop"',
    "$editionNumber = " + edition,
    source.replace(/\r?\n/g, eol),
    "[Console]::Write($searchShell)"
  ].join(eol);
  const encoded = Buffer.from(script, "utf16le").toString("base64");
  return spawnSync("pwsh", ["-NoProfile","-NonInteractive","-EncodedCommand",encoded], {encoding:"utf8"});
}

for (const [label,eol] of [["CRLF","\r\n"],["LF","\n"]]) {
  test(label + " retains all six controls exactly once", () => {
    const {status, stdout, stderr} = render(fragment,eol,79);
    assert.equal(status,0,stderr);
    for (const k of ["query","domain","kind","view","results","status"]) {
      assert.equal(stdout.split('id="proof-search-' + k + '"').length, 2,k);
    }
    assert.match(stdout, /<select id="proof-search-view"><option value="families">Table families/);
  });
}
test("incomplete search markup fails the render", () => {
  const damaged = fragment.replace('id="proof-search-query"', 'id="broken"');
  const {status, stderr} = render(damaged,"\r\n",79);
  assert.notEqual(status,0);
  assert.match(stderr,/Missing or duplicated search element/);
});
test("pre-family shell stays ungrouped", () => {
  const {status, stdout, stderr} = render(fragment,"\r\n",32);
  assert.equal(status,0,stderr);
  assert(!stdout.includes('id="proof-search-view"'));
});
