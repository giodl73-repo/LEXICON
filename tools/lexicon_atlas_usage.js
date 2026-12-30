"use strict";

const assert = require("node:assert/strict");
const { read } = require("./lexicon_atlas");

// A comparison tests its bound sense even when the supplied value fails or
// is missing. Context can explain a decision but has no result of its own.
// Count each use once per case across both evidence states.
function atlasUsage(catalog, guides) {
  const cases = new Map();
  const owners = new Map();
  const senses = new Map();
  const admissions = new Map();
  const waveOf = new Map();
  for (const wave of [1, 2, 3, 4, 5]) {
    const manifest = JSON.parse(read(`reference/lexicon-collection-wave-${wave}-admissions-v1.json`));
    for (const { id } of manifest.entries) {
      assert(!admissions.has(id) && catalog.entries.has(id), id);
      admissions.set(id, wave);
    }
  }
  for (const [id, entry] of catalog.entries) {
    owners.set(id, { wave: admissions.get(id) || 0, links: new Map(), tested: false, firstUse: null, firstTest: null });
    for (const ref of entry.senses) senses.set(ref, { tests: [], context: [] });
  }
  const transfers = new Set();
  for (const [guide, { results }] of guides) {
    // A guide belongs to the wave introducing its newest constituent.
    const wave = Math.max(...results.flatMap(row => row.senses.map(ref =>
      owners.get(catalog.senses.get(ref).owner.id).wave)));
    assert(wave, guide + " has no admitted Table");
    waveOf.set(guide, wave);
    for (const { item, senses: refs } of results) {
      const { id, question } = item;
      const inputs = new Set(Object.values(item.inputs).map(i => i.sense));
      const testedOwners = new Set([...inputs].map(ref => catalog.senses.get(ref).owner.id));
      const transfer = wave >= 3 && testedOwners.size >= 2 &&
        [...testedOwners].every(owner => owners.get(owner).wave < wave);
      if (transfer) transfers.add(id);
      assert(!cases.has(id), "duplicate case " + id);
      cases.set(id, { guide, wave, transfer, question });
      for (const ref of refs) {
        const owner = owners.get(catalog.senses.get(ref).owner.id);
        const test = inputs.has(ref);
        senses.get(ref)[test ? "tests" : "context"].push(id);
        owner.tested ||= test;
        owner.firstUse = Math.min(owner.firstUse ?? wave, wave);
        if (test) owner.firstTest = Math.min(owner.firstTest ?? wave, wave);
        if (!owner.links.has(id)) owner.links.set(id, { question, tests: [], context: [], transfer });
        owner.links.get(id)[test ? "tests" : "context"].push(ref);
      }
    }
  }
  const use = ref => {
    const { tests, context } = senses.get(ref);
    return tests.length ? "tested" : context.length ? "context" : "unused";
  };
  return { owners, senses, cases, transfers, waveOf, use };
}

// The printed reference points into the companion Reader. One cover, a
// page per contents range and one sheet per recipe precede its case pages.
function readerOrder(guides) {
  const ranges = [
    [0, 4, "Evidence, practices and decisions"],
    [4, 7, "Works, stories and places"],
    [7, 9, "Observation and comparison"],
    [9, 11, "Living systems and care"],
    [11, 13, "Infrastructure and institutions"],
    [13, 15, "Collective decisions and rules"],
    [15, 17, "Learning and language"],
    [17, 19, "Judgment and work"],
    [19, 21, "Markets and public data"],
    [21, 23, "Images, places and design"],
    [23, 25, "Performance and reading"],
    [25, 27, "Books and historical evidence"],
    [27, 29, "Maps and living traditions"],
    [29, 31, "Language and comparison"],
    [31, 33, "Algorithms, files and retrieval"],
    [33, 35, "Claims, knowledge and agency"],
    [35, 37, "Perception and uncertainty"],
    [37, 39, "Physical systems and observation"],
    [39, 41, "Engineering and work"],
    [41, 43, "Participation and traditions"],
    [43, 44, "Institutions, music and reading"],
  ];
  let page = 1 + ranges.length;
  const casePages = new Map();
  for (const { results } of guides.values()) {
    page++;
    for (const { item } of results) casePages.set(item.id, ++page);
  }
  return { ranges, casePages };
}

module.exports = { atlasUsage, readerOrder };
