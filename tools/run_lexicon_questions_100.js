"use strict";

// Replay only the locked, locally rendered search indexes. Do not score by token overlap.
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const crypto = require("node:crypto");
const assert = require("node:assert/strict");
const { pathToFileURL } = require("node:url");
const root = path.resolve(__dirname, "..");
const fixtures = path.join(root, "fixtures/lexicon-questions-100");
const scratch = path.join(root, "target/lexicon-questions-100");
const wave = path.join(root, "context/waves/2026-08-21-funded-domain-gap-roadmap");
const arg = process.argv.indexOf("--packages");
const packages = arg !== -1 ? path.resolve(process.argv[arg + 1]) : null;
const source = n => packages ? path.join(packages, "Lexicon-Wave-" + n, "site") :
  path.join(root, "target/proof-set-sim-" + (75 + n));
const read = p => fs.readFileSync(p, "utf8").replace(/\r\n/g, "\n");
const load = p => JSON.parse(read(p));
const sha = content => crypto.createHash("sha256").update(content).digest("hex");
const lock = load(path.join(fixtures, "lock.json"));
const questionsPath = path.join(fixtures, "questions.json");
const questions = load(questionsPath);
const searchHash = "6de428c5a23ddfa51c814d75faebd920ab320364fc3bcdbfb8e2f92bc94a4b60";
const questionHash = "c0cfe4974580ae760e3d9a6bb32168059b00b6fca270d9ad6a53382e91e8ddf3";
const terms = s => s.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().match(/[a-z0-9]+/g) || [];
const stops = new Set("a an and are as at be by did do does for from how in is it of on or the to was were what when where which why with".split(" "));

function verifyInputs() {
  assert.equal(sha(read(questionsPath)), questionHash);
  assert.equal(lock.questions_sha256, questionHash);
  assert.equal(lock.plan_sha256, sha(read(path.join(wave, "LEXICON-100-QUESTIONS-PLAN.md"))));
  assert.deepEqual(lock.reader_budget, {records_before_grouping: 20, group_pages_per_query: 5, queries_per_question: 2});
  assert.deepEqual(lock.control, {k1: 1.2, b: 0.75});
  assert.deepEqual(lock.editions.map(e => e.wave), [1,2,3,4]);
  assert.equal(questions.length, 100);
  for (const key of ["question", "account_key", "source"]) {
    assert.equal(new Set(questions.map(q => q[key])).size, 100, key);
  }
  const sites = new Map();
  for (const [i, q] of questions.entries()) {
    assert.equal(q.n, i + 1);
    assert.equal(q.kind, ["Distinction", "Distinction", "Meaning", "Application", "Open"][i % 5]);
    assert(q.requirement && q.profile && q.license && q.author);
    assert(q.question.split(/\s+/).length <= 24);
    assert(q.retry.length && q.retry.trim().split(/\s+/).length <= 5);
    assert(terms(q.retry).every(w => terms(q.question).includes(w)), q.n);
    sites.set(q.community, (sites.get(q.community) || 0) + 1);
  }
  assert.equal(sites.size, 20);
  assert([...sites.values()].every(v => v === 5));
}

function edition(e) {
  const dir = source(e.wave);
  for (const [p, h] of Object.entries(e.hashes)) assert.equal(sha(fs.readFileSync(path.join(dir,p))), h, p);
  const manifest = load(path.join(dir, "manifest.json"));
  assert.equal(manifest.source_commit, e.commit);
  assert.equal(manifest.edition, e.edition);
  assert.equal(manifest.workspace_dirty_at_render, false);
  const data = load(path.join(dir, "search-index.json"));
  assert.equal(data.length, e.records);
  const paths = new Set(data.map(d => d.path));
  assert(data.every(d => paths.has(d.familyKey) && d.familyHref));
  assert.equal(sha(fs.readFileSync(path.join(dir, "assets/search.js"))), searchHash);
  const context = {window:{}};
  vm.runInNewContext(read(path.join(dir, "assets/search.js")), context);
  const api = context.window.LexiconSearchFamilies;
  const groups = list => Array.from(api.groupRecords(list.slice(0, 20)), g => g.key);
  return {dir, data, groups, search: text => groups(api.searchRecords(data, text, "", ""))};
}

// Unweighted conventional control. Fit on the unmodified Wave 4 search records alone.
function bm25(data) {
  const docs = [], df = new Map();
  let length = 0;
  for (const rec of data) {
    const counts = new Map();
    const words = terms([rec.title, rec.summary, rec.text].join(" ")).filter(w => !stops.has(w));
    for (const w of words) counts.set(w, (counts.get(w) || 0) + 1);
    for (const w of counts.keys()) df.set(w, (df.get(w) || 0) + 1);
    length += words.length;
    docs.push({rec, counts, size: words.length});
  }
  const mean = length / docs.length;
  const {k1, b} = lock.control;
  return question => {
    const words = Array.from(new Set(terms(question).filter(w => !stops.has(w))));
    const score = d => words.reduce((sum, w) => {
      const tf = d.counts.get(w);
      if (!tf) return sum;
      const idf = Math.log(1 + (docs.length - df.get(w) + 0.5) / (df.get(w) + 0.5));
      return sum + idf * tf * (k1 + 1) / (tf + k1 * (1 - b + b * d.size / mean));
    }, 0);
    return docs.map(d => ({rec:d.rec, value:score(d)})).filter(r => r.value > 0)
      .sort((a,b) => b.value - a.value || a.rec.title.localeCompare(b.rec.title))
      .map(r => r.rec);
  };
}

function ranked() {
  verifyInputs();
  const rows = questions.map(q => ({n:q.n, routes:[]}));
  for (const e of lock.editions) {
    const {search, data, groups} = edition(e);
    const control = e.wave === 4 && bm25(data);
    for (const [i,q] of questions.entries()) {
      rows[i].routes.push(search(q.question), search(q.retry));
      if (control) rows[i].routes.push(groups(control(q.question)));
    }
    console.log(e.edition + " checked 100 full titles and 100 shorter searches");
  }
  return rows;
}

function restoredHome(dir, wave) {
  const dest = path.join(scratch, "control-" + wave);
  fs.mkdirSync(path.join(dest,"assets"), {recursive:true});
  for (const file of ["site.css","site-data.js","search.js","handoff.js"]) {
    fs.copyFileSync(path.join(dir,"assets",file),path.join(dest,"assets",file));
  }
  const original = fs.readFileSync(path.join(dir,"index.html"),"utf8");
  assert(!original.includes('id="proof-search-view"'));
  const change = [
    '<label for="proof-search-view">Result view',
    '<select id="proof-search-view"><option value="families">Table families</option><option value="records">All records</option></select>',
    '</label>',
    '</div>',
    '<p class="proof-search__families-boundary">Table families show exact publication ownership, not broader/narrower, synonym, relatedness, dependency, or closure.</p>',
    '<p id="proof-search-status"'
  ].join(original.includes("\r\n") ? "\r\n" : "\n");
  const fixed = original.replace(/<\/div>\r?\n<p id="proof-search-status"/,change);
  assert.notEqual(fixed,original);
  fs.writeFileSync(path.join(dest,"index.html"),fixed);
  return dest;
}

async function checkBrowser(rows) {
  const {chromium} = require("../browser/inspector/node_modules/playwright");
  const browser = await chromium.launch({headless:true});
  const errors = [], observed = [];
  const test = async (e, data, dir, target, mode) => {
    const page = await browser.newPage();
    const byHref = new Map(data.map(r => [r.familyHref,r.familyKey]));
    const original = mode === "original";
    page.on("pageerror", err => errors.push(err.message));
    page.on("console", m => { if (m.type() === "error") errors.push(m.text()); });
    await page.route(/^https?:/, route => {errors.push(route.request().url());return route.abort();});
    await page.goto(pathToFileURL(path.join(target,"index.html")).href);
    const input = page.locator("#proof-search-query");
    assert.equal(await page.evaluate(() => window.LEXICON_SEARCH_INDEX.length),data.length);
    assert.equal(await page.locator("#proof-search-view").count(),original ? 0 : 1);
    if (!original) assert.equal(await page.locator("#proof-search-view").inputValue(),"families");
    const result = {wave:e.wave,mode,searches:0,blank_status:0,with_groups:0,expected_lists:0};
    for (const [i,q] of questions.entries()) {
      for (const [j,query] of [q.question,q.retry].entries()) {
        await input.fill(query);
        const actual = await page.evaluate(() => ({
          status: document.querySelector("#proof-search-status").textContent,
          value: document.querySelector("#proof-search-query").value,
          links: [...document.querySelectorAll(".proof-search__family-heading > a")].map(a => a.getAttribute("href")),
          any: document.querySelectorAll("#proof-search-results a").length
        }));
        assert.equal(actual.value,query);
        result.searches++;
        if (!actual.status.trim()) result.blank_status++;
        if (actual.links.length) result.with_groups++;
        if (original) {
          assert.equal(actual.any,0);
          assert.equal(actual.status,"");
        } else {
          assert(actual.status.trim());
          assert.deepEqual(actual.links.map(h => byHref.get(h)), rows[i].routes[(e.wave-1)*2+j],
            "Wave "+e.wave+", task "+q.n+", query "+(j+1));
          result.expected_lists++;
          for (const href of actual.links.slice(0,5)) assert(fs.existsSync(path.join(dir,href)),href);
        }
      }
    }
    await page.close();
    observed.push(result);
    console.log(JSON.stringify(result));
  };
  try {
    for (const e of lock.editions) {
      const {dir,data} = edition(e);
      await test(e,data,dir,dir,"original");
      await test(e,data,dir,restoredHome(dir,e.wave),"restored");
    }
    const fresh = process.argv.indexOf("--rebuilt");
    if (fresh !== -1) {
      const e = lock.editions[3];
      const dir = path.resolve(process.argv[fresh + 1]);
      for (const p of ["search-index.json","assets/search.js","assets/site-data.js"]) {
        assert.equal(sha(fs.readFileSync(path.join(dir,p))),e.hashes[p],"Rebuilt "+p);
      }
      await test(e,load(path.join(dir,"search-index.json")),dir,dir,"rebuilt");
    }
    assert.deepEqual(errors, []);
    fs.writeFileSync(path.join(scratch,"browser.json"),JSON.stringify(observed,null,2)+"\n");
  } finally {await browser.close();}
}

async function main() {
  const results = ranked();
  fs.mkdirSync(scratch, {recursive:true});
  const packet = JSON.stringify(results) + "\n";
  const out = path.join(scratch, "routes.json");
  const pin = path.join(fixtures, "review.json");
  if (fs.existsSync(pin)) assert.equal(sha(packet),load(pin).routes_sha256);
  if (process.argv.includes("--check")) assert.equal(read(out),packet);
  else fs.writeFileSync(out, packet);
  console.log("900 lists including 100 BM25 comparisons. SHA-256 " + sha(packet));
  if (process.argv.includes("--browser")) await checkBrowser(results);
}
if (require.main === module) main().catch(e => {console.error(e);process.exitCode=1;});
module.exports = {verifyInputs, edition, bm25, ranked};
