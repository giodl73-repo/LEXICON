"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { read } = require("./lexicon_atlas");

// The Table file identifies the owner. The fragment identifies a local
// sense, even when a pointer wraps the code in the first column.
const fragment = ref => "#lx-sense-" + ref.split("/")[1];

function linkSenses({ directory, catalog, usage, href, title, esc }) {
  const questions = new Map();
  const orientations = new Map();
  for (const { id, file, senses } of catalog.entries.values()) {
    const markdown = read(file);
    const [before, section] = markdown.split(/^## Sense table\s*$/m);
    assert(section, "missing sense table " + file);
    const orientation = before.match(/^\*\*([^\n]+\?)\*\*\r?$/m);
    if (orientation) orientations.set(id, orientation[1]);
    // Two legacy Tables supply a tagline or measured subset in place
    // of a governing question. Retain the author's own wording.
    const rows = section.split(/^## /m)[0].matchAll(/^\|\s*\x60([a-z0-9-]+)\x60\s*\|\s*([^|]+?)\s*\|/gm);
    for (const [, key, question] of rows) {
      const ref = "sense:" + id + "/" + key;
      assert(senses.includes(ref) && !questions.has(ref), ref);
      questions.set(ref, question);
    }
    const target = path.join(directory, href(file));
    const html = fs.readFileSync(target, "utf8");
    const start = html.indexOf(`id="tables__entries__${id}md__sense-table"`);
    const end = html.indexOf("</table>", start);
    assert(start >= 0 && end > start, "missing sense table in " + target);
    const missing = new Set(senses);
    const original = html.slice(start, end);
    const headers = [...original.matchAll(/<th\b[^>]*>([^<]+)<\/th>/g)].map(m => m[1].trim());
    assert(headers.length >= 3, "missing sense table labels " + file);
    const table = original.replace("<table>", '<table class="at-sense-table">').replace(/<tr>\s*<td[^>]*>\s*<code>(.*?)<\/code>\s*<\/td>\s*<td[^>]*>([\s\S]*?)<\/td>/gs,
      (row, raw, text) => {
        const ref = "sense:" + id + "/" + raw.replace(/<[^>]+>/g, "").trim();
        assert(missing.delete(ref), ref + " absent or repeated in Table");
        assert.equal(text.replace(/\s+/g, " ").trim().replaceAll("&#39;", "'").replaceAll("&amp;", "&"),
          questions.get(ref), ref + " row caption");
        const { tests, context } = usage.senses.get(ref);
        const links = (ids, label) => ids.map(cid =>
          `<a href="../atlas.html#${cid}" title="${esc(usage.cases.get(cid).question)}">${label} · ${esc(title(cid))}</a>`);
        const uses = [...links(tests, "Test"), ...links(context, "Context")];
        const routes = uses.length ? `<small class="at-sense-cases">${uses.join(" ")}</small>` : "";
        return row.replace("<tr>", `<tr class="at-sense-row" id="${fragment(ref).slice(1)}" tabindex="-1">`)
          .replace(/<\/td>$/, routes + "</td>");
      }).replace(/<tr class="at-sense-row"[\s\S]*?<\/tr>/g, row => {
        let column = 0;
        const labeled = row.replace(/<td\b/g, () => '<td data-column="' + esc(headers[column++]) + '"');
        assert.equal(column, headers.length, "uneven sense row " + file);
        return labeled;
      });
    assert.equal(missing.size, 0, "unlinked sense in " + file);
    const linked = html.slice(0, start) + table + html.slice(end);
    fs.writeFileSync(target, linked.replace("</head>", '<link rel="stylesheet" href="../assets/atlas.css">\n</head>'));
  }
  assert.equal(questions.size, catalog.senses.size);
  return { questions, orientations };
}

module.exports = { fragment, linkSenses };
