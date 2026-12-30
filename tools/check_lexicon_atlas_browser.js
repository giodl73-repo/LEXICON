"use strict";

// Reuse the repository's pinned Playwright install. Run against a local proof.
const { chromium } = require("../browser/inspector/node_modules/playwright");
const { pathToFileURL } = require("node:url");
const assert = require("node:assert/strict");
const path = require("node:path");
const fs = require("node:fs");
const { root, read, sha } = require("./lexicon_atlas");
const ledger = JSON.parse(read("guides/atlas/ledger.json"));
const receipts = ledger.guides.flatMap(g => g.cases);
const site = path.resolve(process.argv[2] || path.join(root, "target/proof-set-sim-82"));
const atlas = pathToFileURL(path.join(site, "atlas.html")).href;

async function verify() {
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1350, height: 950 } });
    const errors = [];
    page.setDefaultTimeout(20000);
    page.on("pageerror", e => errors.push(e.message));
    page.on("console", msg => { if (msg.type() === "error") errors.push(msg.text()); });
    await page.route(/^https?:/, r => { errors.push("network request " + r.request().url()); return r.abort(); });
    const visit = async id => {
      await page.goto(atlas + "#" + id);
      await page.locator(`.at-ready #${id}`).waitFor({ state: "visible" });
    };
    const current = page.locator(".at-case:visible");
    const matches = async id => {
      await page.locator(".at-ready #" + id).waitFor({ state: "visible" });
      assert.equal(await current.count(), 1);
      assert.equal(await current.getAttribute("id"), id);
      assert.equal(await page.locator("[data-case][aria-current]").getAttribute("data-case"), id);
    };
    await visit("road-safety");
    await matches("road-safety");
    assert.equal(await page.locator(".at-case").count(), 1000);
    const traced = await page.evaluate(() => [...document.querySelectorAll(".at-trace")].map(d => ({
      query: d.querySelector("button").dataset.save, text: d.querySelector("pre").textContent,
    })));
    const expected = new Map(receipts.flatMap(c => [c.initial, c.revised]).map(t => [t.query, t.sha256]));
    assert.equal(traced.length, 2_000);
    for (const { query, text } of traced) {
      assert.equal(sha(text), expected.get(query), query + " in page");
      expected.delete(query);
    }
    assert.equal(expected.size, 0);

    await current.getByRole("button", { name: "Initial", exact: true }).click();
    assert.equal(await current.locator(".at-revised:visible").count(), 0);
    await current.locator("[data-reveal]").click();
    assert.equal(await current.locator(".at-change").isVisible(), true);
    await current.locator(".at-next a").first().click();
    await matches("program-effectiveness");
    assert.match(await current.locator(".at-outcomes").innerText(), /62 out of 100/);
    await page.goBack();
    await matches("road-safety");
    const search = page.locator("#at-query");
    await search.fill("impossibleword");
    assert.equal(await page.locator("#at-count").innerText(), "No matching cases");
    await search.fill("free indirect");
    await search.press("Enter");
    await matches("borrowed-exclamation");
    await page.locator("#at-reset").click();
    assert.equal(await page.locator("a[data-case]:visible").count(), 1000);

    const scope = page.locator("#at-scope");
    const visible = page.locator("a[data-case]:visible");
    const result = page.locator("#at-result");
    await scope.selectOption("5");
    assert.equal(await visible.count(), 250);
    assert.equal(await visible.first().getAttribute("data-case"), "desk-roster");
    for (const [value, expected] of [["incomplete-complete", 141], ["complete-incomplete", 88], ["incomplete-incomplete", 21]]) {
      await result.selectOption(value);
      assert.equal(await visible.count(), expected);
    }
    await result.selectOption("");
    await scope.selectOption("transfer-5");
    assert.equal(await visible.count(), 50);
    await visible.first().click();
    await matches("visitor-register");
    await scope.selectOption("4");
    assert.equal(await visible.count(), 250);
    assert.equal(await visible.first().getAttribute("data-case"), "inked-ridge");
    for (const [value, expected] of [["incomplete-complete", 135], ["complete-incomplete", 83], ["incomplete-incomplete", 32]]) {
      await result.selectOption(value);
      assert.equal(await visible.count(), expected);
    }
    await page.locator("#at-reset").click();
    assert.equal(await result.inputValue(), "");
    await scope.selectOption("transfer-3");
    assert.equal(await visible.count(), 50);
    await scope.selectOption("3");
    assert.equal(await visible.count(), 225);
    assert.equal(await visible.first().getAttribute("data-case"), "smaller-roll");
    await scope.selectOption("topic-20");
    assert.equal(await visible.count(), 22);
    await scope.selectOption("transfer");
    assert.equal(await visible.count(), 175);
    await visible.first().click();
    await matches("club-register");
    await scope.selectOption("2");
    assert.equal(await visible.count(), 175);
    assert.equal(await visible.first().getAttribute("data-case"), "balance-log");
    await scope.selectOption("1");
    assert.equal(await visible.count(), 100);
    await scope.selectOption("topic-10");
    assert.equal(await visible.count(), 31);
    await search.fill("earlier offer");
    await search.press("Enter");
    await matches("earlier-offer");
    await page.locator("#at-reset").click();
    assert.equal(await scope.inputValue(), "");
    assert.equal(await visible.count(), 1000);
    await page.goto(atlas + "?scope=4&result=incomplete-incomplete");
    assert.equal(await visible.count(), 32);
    await matches(await visible.first().getAttribute("data-case"));
    await page.goto(atlas + "?scope=4");
    await matches("inked-ridge");
    assert.equal(await current.locator("a.at-bridge").count(), 2);
    await current.locator('a.at-bridge[href="#wax-letter"]').click();
    await matches("wax-letter");
    await current.locator("a.at-bridge").click();
    await matches("repeat-tile");
    await current.locator("summary").filter({ hasText: "query traces" }).click();
    await current.locator(".at-trace summary").last().click();
    const [revised] = await Promise.all([page.waitForEvent("download"), current.locator("[data-save]").last().click()]);
    assert.equal(revised.suggestedFilename(), "repeat-tile-revised.lexicon-query");
    assert.equal(sha(fs.readFileSync(await revised.path())), receipts.find(r => r.id === "repeat-tile").revised.sha256);
    await page.goto(atlas + "?scope=transfer-4");
    await matches("wax-letter");
    assert.equal(await visible.count(), 75);
    await page.goto(atlas + "?scope=transfer");
    await matches("club-register");
    assert.equal(await visible.count(), 175);
    await page.goto(atlas + "?scope=transfer#suspension-power");
    await matches("suspension-power");
    await page.goto(atlas + "?scope=3#lost-seat");
    await matches("lost-seat");
    assert.equal(await visible.count(), 225);
    await current.locator("a.at-bridge").click();
    await matches("booking-reply");
    await current.locator("summary").filter({ hasText: "Concepts in this case" }).click();
    assert.match(await current.locator("span.at-bridge").innerText(), /Transfer case/);
    assert.equal(await current.locator('h3:has-text("Tested inputs") + ul a').count(), 2);
    assert.equal(await current.locator('h3:has-text("Supporting context") + ul a').count(), 1);
    await page.goBack();
    await matches("lost-seat");
    await visit("library-and-studio");
    await current.locator(".at-next a").first().click();
    await matches("offset-clocks");
    await visit("missing-exposure");
    await current.locator("summary").filter({ hasText: "query traces" }).click();
    await current.locator(".at-trace summary").first().click();
    const [download] = await Promise.all([page.waitForEvent("download"), current.locator("[data-save]").first().click()]);
    assert.equal(download.suggestedFilename(), "missing-exposure-initial.lexicon-query");
    assert.equal(sha(fs.readFileSync(await download.path())), receipts[3].initial.sha256);

    await current.locator("summary").filter({ hasText: "Concepts in this case" }).click();
    await current.locator("[data-sense]").first().click();
    assert.match(page.url(), /tables-entries-traffic-exposure\.html#lx-sense-/);
    await page.locator("tr.at-sense-row:target").waitFor({ state: "visible" });
    assert.equal(await page.locator("tr.at-sense-row:target").count(), 1);
    await page.locator('[data-atlas-cases] a[href$="#road-safety"]').click();
    await matches("road-safety");
    await current.locator(".at-recipe-line a").click();
    assert.match(page.url(), /guides-atlas-who-is-counted\.html/);
    await page.locator('[data-atlas-cases] a[href$="#rule-fairness"]').click();
    await matches("rule-fairness");
    await page.locator(".site-nav").getByText("Reader", { exact: true }).click();
    await page.getByRole("link", { name: "Explore 1000 worked cases" }).click();
    await matches("road-safety");

    for (const width of [1350, 840, 390, 320]) {
      await page.setViewportSize({ width, height: 880 });
      await page.emulateMedia({ colorScheme: width === 840 ? "dark" : "light" });
      const checks = await page.evaluate(() => {
        const issues = [];
        const articleList = document.querySelectorAll(".at-case");
        const previous = document.querySelector(".at-case:not([hidden])");
        previous.hidden = true;
        for (const c of articleList) {
          c.hidden = false;
          if (document.documentElement.scrollWidth > innerWidth + 1) issues.push(c.id + ": page overflow");
          if (c.querySelector(".at-checks").scrollWidth > c.clientWidth + 1) issues.push(c.id + ": table overflow");
          c.hidden = true;
        }
        previous.hidden = false;
        return issues;
      });
      assert.deepEqual(checks, [], width + "px " + checks.slice(0, 3));
    }

    await page.locator("#at-browser > summary").click();
    await search.fill("cart track");
    await page.locator('[data-case="meadow-edge"]').click();
    await matches("meadow-edge");
    assert.equal(await page.locator("#at-browser").evaluate(d => d.open), false);
    await current.locator(".at-sequence a").last().click();
    await matches("balance-log");
    await visit("reading-list");
    await current.locator(".at-sequence a").last().click();
    await matches("smaller-roll");
    await page.locator("#at-browser > summary").click();
    await scope.selectOption("transfer");
    await search.fill("");
    assert.equal(await visible.count(), 175);
    await page.locator('[data-case="booking-reply"]').click();
    await matches("booking-reply");
    await current.locator(".at-sequence a").last().click();
    await matches("inked-ridge");
    await visit("service-flag");
    await current.locator(".at-sequence a").last().click();
    await matches("desk-roster");
    await current.locator("a.at-bridge").click();
    await matches("visitor-register");
    await visit("signed-question-record");
    assert.equal(await current.locator("a.at-bridge").count(), 0);
    await visit("editorial-witness");
    await current.locator(".at-sequence").getByText("First case", { exact: false }).click();
    await matches("road-safety");
    await page.locator(".site-nav").getByText("Coverage", { exact: true }).click();
    const entries = page.locator("#cv-rows li:visible");
    await page.locator(".cv-filter").waitFor({ state: "visible" });
    assert.equal(await entries.count(), 1000);
    assert.equal(await page.locator("#cv-total").innerText(), "1000 concepts · 1000 distinct cases");
    const layer = page.locator("#cv-set");
    const use = page.locator("#cv-use");
    assert.equal(await entries.locator('.cv-uses a[href^="atlas.html#"]').count(), 2208);
    await page.locator(".cv-intro a").first().click();
    await page.waitForURL(/\?set=reused#concepts/);
    assert.equal(await layer.inputValue(), "reused");
    assert.equal(await entries.count(), 85);
    assert.equal(await entries.locator('[data-use="test"]').count(), 210);
    assert.equal(await page.locator("#cv-total").innerText(), "85 concepts · 397 distinct cases");
    await layer.selectOption("promoted");
    assert.equal(await layer.inputValue(), "promoted");
    assert.equal(await entries.count(), 82);
    assert.equal(await entries.locator('[data-use="test"]').count(), 171);
    assert.equal(await page.locator("#cv-total").innerText(), "82 concepts · 432 distinct cases");
    await layer.selectOption("recovered");
    assert.equal(await entries.count(), 56);
    assert.equal(await entries.locator('[data-use="test"]').count(), 104);
    assert.equal(await page.locator("#cv-total").innerText(), "56 concepts · 157 distinct cases");
    await layer.selectOption("new");
    assert.equal(await entries.count(), 200);
    assert.equal(await entries.locator('[data-use="test"]').count(), 200);
    assert.equal(await entries.locator('[data-use="context"]').count(), 50);
    await layer.selectOption("earlier");
    assert.equal(await entries.count(), 800);
    await layer.selectOption("");
    await use.selectOption("tested");
    assert.equal(await entries.count(), 1000);
    await use.selectOption("context");
    assert.equal(await entries.count(), 298);
    assert.equal(await entries.locator("details[open]").count(), 298);
    await use.selectOption("unused");
    assert.equal(await entries.count(), 992);
    assert.equal(await entries.locator("details[open]").count(), 992);
    await page.locator("#cv-clear").click();
    await page.locator("#cv-search").fill("turnout reference round");
    assert.equal(await entries.count(), 1);
    assert.equal(await entries.locator("details[open]").count(), 1);
    assert.match(await entries.locator(".cv-title").innerText(), /Voter turnout/);
    await page.locator("#cv-clear").click();
    for (const width of [320, 390, 840, 1350]) {
      await page.setViewportSize({ width, height: 900 });
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), width + "px all concepts");
    }
    const classes = [100, 120, 55, 160, 70, 140, 155, 85, 55, 60];
    for (const [i, n] of classes.entries()) {
      await page.locator(`[data-range="${i}00"]`).click();
      assert.equal(await entries.count(), n);
    }
    const division = page.locator("#cv-division");
    await page.locator('[data-range="500"]').click();
    await division.selectOption("560");
    assert.equal(await entries.count(), 0);
    await division.selectOption("590");
    assert.equal(await entries.count(), 10);
    const filter = page.locator("#cv-search");
    await filter.fill("three otters");
    assert.equal(await entries.count(), 1);
    for (const width of [320, 390, 840, 1350]) {
      await page.setViewportSize({ width, height: 900 });
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), width + "px coverage");
    }
    await entries.locator('.cv-uses a[href$="#bridge-camera"]').click();
    await matches("bridge-camera");
    await page.locator(".site-nav").getByText("Coverage", { exact: true }).click();
    await page.locator("#cv-clear").click();
    await filter.fill("waiting time care clock");
    await entries.locator(".cv-title").first().click();
    assert.match(page.url(), /tables-entries-care-waiting-time\.html/);
    await page.locator('[data-atlas-cases] a[href$="#earlier-offer"]').click();
    await matches("earlier-offer");
    const coverage = pathToFileURL(path.join(site, "coverage.html")).href;
    await page.goto(coverage + "?set=new&class=400&division=420&q=neither+nor#concepts");
    assert.equal(await entries.count(), 1);
    await entries.locator('.cv-uses a[href$="#lamps-agree"]').click();
    await matches("lamps-agree");
    await page.goto(coverage + "?set=earlier&class=700&division=760&q=printing+ridge#concepts");
    assert.equal(await entries.count(), 1);
    assert.equal(await entries.locator("details[open]").count(), 1);
    await entries.locator('[data-role="tested"] a[href$="#inked-ridge"]').first().click();
    await matches("inked-ridge");
    await current.locator("summary").filter({ hasText: "Concepts in this case" }).click();
    await current.locator("[data-sense]").first().click();
    assert.match(page.url(), /tables-entries-relief-printing\.html#lx-sense-printing-ridge$/);
    const target = page.locator("tr.at-sense-row:target");
    await target.waitFor({ state: "visible" });
    assert.match(await target.innerText(), /Where does the dark line run/);
    assert.match(await page.locator('[data-atlas-cases] li:has(a[href$="#inked-ridge"])').innerText(), /^Test/);
    await target.locator('a[href$="#inked-ridge"]').click();
    await matches("inked-ridge");
    await current.locator(".at-recipe-line a").first().click();
    await page.locator('a[href$="__repeat-tile"]').first().click();
    assert.match(page.url(), /#guides__atlas__read-the-matrixmd__repeat-tile$/);
    await page.goto(coverage + "?set=earlier&q=Does+a+reversed+proof+align+with+the+block#concepts");
    assert.equal(await entries.count(), 1);
    await entries.locator('a[href$="#lx-sense-block-transfer"]').click();
    assert.match(page.url(), /#lx-sense-block-transfer$/);
    await target.waitFor({ state: "visible" });
    assert.equal(await target.locator(".at-sense-cases a").count(), 2);
    for (const width of [320, 390, 840, 1350]) {
      await page.setViewportSize({ width, height: 880 });
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), width + "px sense row");
      assert.equal(await target.evaluate(row => getComputedStyle(row).display), width <= 390 ? "block" : "table-row");
      assert.equal(await target.locator("td").nth(1).getAttribute("data-column"), "Governing question");
    }
    await target.locator('a[href$="#wax-letter"]').click();
    await matches("wax-letter");
    await page.goto(coverage + "?set=earlier&q=Which+part+of+a+carved+block+printed+the+dark+line#concepts");
    assert.equal(await entries.count(), 1);
    assert.match(await entries.locator(".cv-caption").innerText(), /carved block/);
    assert.deepEqual(errors, []);
    console.log("OK offline Atlas, 1000 cases at 4 widths, 2,000 exact traces, 175 transfers, sense roles, switch, search, wave and subject filters, history, download, backlinks, Reader and subject coverage");
  } finally {
    await browser.close();
  }
}

verify().catch(error => { console.error(error); process.exitCode = 1; });
