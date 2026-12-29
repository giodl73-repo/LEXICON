"use strict";

// book.html carries an interactive dictionary followed by a separate print
// projection. Links in the latter must work without a checkout or local path.
const assert = require("node:assert/strict");

function prepareCollectionBook(html, catalog, counts, usage, casePages, esc) {
  const split = html.indexOf('<section class="dictionary-book__print-body"');
  const finish = html.indexOf("</main>", split);
  assert(split > 0 && finish > split, "missing print projection");
  let front = html.slice(0, split);
  let print = html.slice(split, finish);
  const identifiers = [...print.matchAll(/ id="([^"]+)"/g)].map(m => m[1]);
  assert.equal(new Set(identifiers).size, identifiers.length);
  const aliases = new Map(identifiers.map((id, i) => [id, "lx-print-" + (i + 1)]));
  const target = id => {
    assert(aliases.has(id), "unknown printed destination " + id);
    return aliases.get(id);
  };
  const heads = new Map();
  const first = new Map();
  const sectionOf = new Map();
  const perSheet = 25;
  const sheetId = n => "lx-list-" + n;
  for (const name of identifiers) {
    const match = /^tables__entries__([a-z0-9-]+)md__/.exec(name);
    if (!match || heads.has(match[1])) continue;
    const entry = catalog.entries.get(match[1]);
    assert(entry, match[1]);
    const letter = entry.title[0].toUpperCase();
    const sheet = sheetId(Math.floor(heads.size / perSheet) + 1);
    sectionOf.set(entry.id, sheet);
    if (!first.has(letter)) first.set(letter, sheet);
    heads.set(entry.id, target(name));
  }
  assert.equal(heads.size, catalog.entries.size);
  const visit = (id, text) => {
    assert(heads.has(id), id);
    return `<a href="#${heads.get(id)}">${text}</a>`;
  };
  // PDF name tokens have a length limit. Give the print copy short,
  // document-local destinations and leave web and canonical IDs untouched.
  print = print.replace(/ (id|aria-labelledby)="([^"]+)"/g, (_, attribute, id) =>
    ` ${attribute}="${target(id)}"`).replace(/<a\s+(?:class="pointer-link"\s+)?href="([^"]+)"([^>]*)>([\s\S]*?)<\/a>/g,
    (whole, url, attrs, text) => {
      if (/^https?:\/\//.test(url)) return whole;
      if (url.startsWith("#")) return `<a href="#${target(url.slice(1))}"${attrs}>${text}</a>`;
      const pointer = /^pointers\/([a-z0-9-]+)\.html$/.exec(url);
      if (pointer) return `<a class="pointer-link" href="#${target("book-pointer-" + pointer[1])}">${text}</a>`;
      if (url.startsWith("entries/tables-entries-")) return `<a href="#${target(url.split("#")[1])}">${text}</a>`;
      assert(url.startsWith("entries/"), "unhandled local print link " + url);
      // The printed book omits specialized views. Keep their titles visible
      // without installing dead links to an absolute build directory.
      return `<span class="at-companion">${text}</span>`;
    });
  assert(!/href="(?!#|https?:)/.test(print), "unconverted local path in print projection");
  // Each Table names a worked question and gives the matching Reader
  // pages by role. Prefer a direct test to an explanatory mention.
  const entryByHead = new Map([...heads].map(([id, head]) => [head, id]));
  const routed = new Set();
  const featured = new Map();
  print = print.replace(/(<article class="dictionary-book__print-table-item"[^>]*>\s*<div class="dictionary-book__content"><h2 id="([^"]+)">[\s\S]*?)(<section class="dictionary-book__print-provenance")/g,
    (_, table, head, provenance) => {
      const id = entryByHead.get(head);
      assert(id && !routed.has(id) && !table.includes("</article>"), "bad Table route " + head);
      routed.add(id);
      const links = [...usage.owners.get(id).links];
      const tested = links.find(([, l]) => l.tests.length);
      assert(tested, "missing tested example " + id);
      const [example, { question }] = tested;
      featured.set(id, casePages.get(example));
      const list = (role, tested) => {
        const matches = links.filter(([, l]) => !!l.tests.length === tested);
        if (!matches.length) return "";
        const pages = matches.map(([key]) => {
          assert(casePages.has(key), key);
          return `<span data-reader-case="${key}">${casePages.get(key)}</span>`;
        });
        return `<span><b>${role}</b> ${pages.join(", ")}</span>`;
      };
      const card = `<aside class="at-print-case" data-reader-entry="${id}">
<div>Lexicon Reader · p. ${casePages.get(example)} · ${example}</div>
<strong>${esc(question)}</strong>
<div class="at-print-pages"><a href="#${sectionOf.get(id)}">Table index</a>${list("Test", true)}${list("Context", false)}</div></aside>`;
      return table + card + "\n" + provenance;
    });
  assert.equal(routed.size, heads.size, "missing Reader route");
  const letters = [...first].map(([letter, anchor]) => `<a href="#${anchor}">${letter}</a>`).join(" ");
  // One short destination per sheet. Each Table links back to the sheet
  // containing its title. The print pass resolves the physical page number.
  const entries = [...heads.keys()];
  const sheets = Math.ceil(entries.length / perSheet);
  const directory = Array.from({ length: sheets }, (_, i) => {
    const slice = entries.slice(i * perSheet, (i + 1) * perSheet);
    const nav = (n, label) => n > 0 && n <= sheets ? `<a href="#${sheetId(n)}">${label}</a>` : "<span></span>";
    const line = id => `<a class="at-list-row" href="#${heads.get(id)}"><span>${esc(catalog.entries.get(id).title)}</span>` +
      `<b data-table-page="${id}">→</b><span>${featured.get(id)}</span></a>`;
    return `<section class="at-list-sheet" id="${sheetId(i + 1)}">
<div class="at-list-top">${nav(i, "← Previous")}<h2>Table index &ensp; · &ensp; ${i + 1} of ${sheets}</h2>${nav(i + 2, "Next →")}</div>
<p class="at-print-letters">${letters}</p>
<div class="at-list-row at-list-key"><span>Concept</span><span>Lexicon</span><span>Reader</span></div>
${slice.map(line).join("\n")}
</section>`;
  }).join("\n");
  print = print.replace("</header>", "</header>\n" + directory);
  assert(print.includes(directory));
  const route = `<section class="at-print-routes">
<h2>Find a Table</h2><p class="at-print-letters">${letters}</p>
<p>Choose a letter, then a title. The index gives a page in each book. From a Table, follow the index link beside the worked question to return.</p>
<h2>Four ways into the collection</h2><ul>
<li>${visit("relief-printing", "Relief printing")} · Which face printed the river?</li>
<li>${visit("enjambment", "Enjambment")} · Where did the poet end the line?</li>
<li>${visit("equal-area-projection", "Equal-area maps")} · Which island is bigger?</li>
<li>${visit("kin-address", "Kin words")} · Does Auntie signal kinship or courtesy?</li>
</ul>
<p>For related concepts, explore the <a href="#${target("print-pointer-heading")}">pointer index</a>.
Each Table lists pages in the companion <strong>Lexicon Reader</strong>. Test marks a comparison and Context marks a supporting use.
Open <strong>atlas.html</strong> in the same edition for ${counts.recipes} recipes and ${counts.cases} synthetic worked cases.</p></section>`;
  front = front.replace("</head>", '<link rel="stylesheet" href="assets/atlas.css">\n</head>')
    .replace('<a href="reader.html">Reader</a>', '<a href="reader.html">Reader</a>\n<a href="atlas.html">Atlas</a>')
    .replace(/<p class="dictionary-book__edition">([^<]*?)<a [^>]+>(sim-\d+)<\/a>(.*?)<a [^>]+>([a-f0-9]+)<\/a> \(([^)]+)\).*?<\/p>/,
      '<p class="dictionary-book__edition">$1$2$3$4 ($5)</p>')
    .replace("Detailed online supplements", "Companion material")
    .replace("through the pointer index or the online graph.", "through the pointer index or the companion site.")
    .replace('</header>\n<section class="dictionary-book__reader"', `${route}\n</header>\n<section class="dictionary-book__reader"`);
  assert(front.includes(route), "missing print routes on title page");
  assert(!/class="dictionary-book__edition">[^<]*<a/.test(front), "unverified edition URL in local proof");
  print = print.replace("edition-specific online companion and manifest", "edition-specific companion files and manifest");
  return front + print + html.slice(finish);
}
module.exports = { prepareCollectionBook };
