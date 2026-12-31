"use strict";

const assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const path = require("node:path");
const test = require("node:test");
const { chromium } = require("../browser/inspector/node_modules/playwright");

test("Environment and Deployment Identity lead to each other's cited sense", async t => {
  const browser = await chromium.launch();
  t.after(() => browser.close());
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const base = "https://lexicon.test/examples/";
  const environment = "environment.md#sense-governed-deployment";
  const deployment = "deployment-identity.md#sense-operated-deployment";
  const pages = new Map();
  for (const name of ["environment.md", "deployment-identity.md"]) {
    const source = path.join(__dirname, "../tables/examples", name);
    const html = execFileSync("pandoc", ["--from=gfm", "--to=html", source], { encoding: "utf8" });
    pages.set(base + name, html);
  }
  await page.route("**/*", route => {
    const body = pages.get(route.request().url());
    return body ? route.fulfill({ contentType: "text/html", body }) : route.abort();
  });

  async function follow(href) {
    const link = page.locator('a[href="' + href + '"]');
    await link.focus();
    await Promise.all([page.waitForURL(base + href), page.keyboard.press("Enter")]);
    await page.waitForLoadState("load");
    return page.locator(":target").evaluateAll(nodes => nodes.map(node => node.id));
  }

  await page.goto(base + environment);
  assert.deepEqual(await follow(deployment), ["sense-operated-deployment"]);
  assert.deepEqual(await follow(environment), ["sense-governed-deployment"]);

  // Corrupt only this page's DOM. Reloading recovers the unaltered source.
  const broken = "deployment-identity.md#sense-missing";
  await page.locator('a[href="' + deployment + '"]').evaluate((link, href) => {
    link.setAttribute("href", href);
  }, broken);
  assert.deepEqual(await follow(broken), []);
  await page.goto(base + environment);
  assert.deepEqual(await follow(deployment), ["sense-operated-deployment"]);
});
