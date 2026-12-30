"use strict";
// Run the released lexical search and its existing control without rewriting the proof.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const {createHash} = require("node:crypto");
const {bm25} = require("./run_lexicon_questions_100.js");
const book = path.resolve(process.argv[2]);
const read = p => fs.readFileSync(path.join(book, p));
const pin = require("../fixtures/lexicon-destination/edition-lock.json").combined;
for (const [name, sha] of Object.entries(pin.files)) {
  assert.equal(createHash("sha256").update(read(name)).digest("hex"), sha);
}
const frame = {window:{}};
for (const name of ["assets/site-data.js","assets/search.js"]) {
  vm.runInNewContext(read(name).toString("utf8"), frame, {filename:name});
}
const api = frame.window.LexiconSearchFamilies;
const data = frame.window.LEXICON_SEARCH_INDEX;
assert.equal(data.length, pin.records);
const baseline = bm25(data);
const groups = rows => Array.from(api.groupRecords(rows.slice(0,20)), g => g.key).slice(0,5);
const queries = JSON.parse(fs.readFileSync(0, "utf8"));
const answers = queries.map(q => ({book:groups(api.searchRecords(data,q,"","")), bm25:groups(baseline(q))}));
process.stdout.write(JSON.stringify(answers));
