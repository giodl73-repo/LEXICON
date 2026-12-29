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
  for (const name of identifiers) {
    const match = /^tables__entries__([a-z0-9-]+)md__/.exec(name);
    if (!match || heads.has(match[1])) continue;
    const entry = catalog.entries.get(match[1]);
    assert(entry, match[1]);
    const letter = entry.title[0].toUpperCase();
    if (!first.has(letter)) first.set(letter, target(name));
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
  print = print.replace(/(<article class="dictionary-book__print-table-item"[^>]*>\s*<div class="dictionary-book__content"><h2 id="([^"]+)">[\s\S]*?)(<section class="dictionary-book__print-provenance")/g,
    (_, table, head, provenance) => {
      const id = entryByHead.get(head);
      assert(id && !routed.has(id) && !table.includes("</article>"), "bad Table route " + head);
      routed.add(id);
      const links = [...usage.owners.get(id).links];
      const [example, { question }] = links.find(([, l]) => l.tests.length) || links[0];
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
<div class="at-print-pages">${list("Test", true)}${list("Context", false)}</div></aside>`;
      return table + card + "\n" + provenance;
    });
  assert.equal(routed.size, heads.size, "missing Reader route");
  const letters = [...first].map(([letter, anchor]) => `<a href="#${anchor}">${letter}</a>`).join(" ");
  const route = `<section class="at-print-routes">
<h2>Find a Table</h2><p class="at-print-letters">${letters}</p>
<h2>Four ways into the collection</h2><ul>
<li>${visit("voter-turnout", "Voter turnout")} · Whose votes and which population count?</li>
<li>${visit("french-elision", "French elision")} · Why does the article change before some silent initials?</li>
<li>${visit("percentile-rank", "Percentile ranks")} · What happens to the students who tie?</li>
<li>${visit("service-recovery", "Service recovery")} · Did the visitor get the promised seat?</li>
</ul>
<p>Links within this proof open a Table or the <a href="#${target("print-pointer-heading")}">pointer index</a>.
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
