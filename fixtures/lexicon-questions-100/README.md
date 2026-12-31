# Lexicon · 100 real questions

The public repository is LEXICON. The product is Lexicon. A local
checkout may use `repos/knowledge-systems/factorium`. Historical
Formarium and Factorium imports remain frozen.

## Open the study

Extract the full folder and open `START-HERE.html` in a browser. No
server or network is needed for reading the rankings, the credited
passages or the repaired book. Source posts and license pages are
external. The Atlas works independently of the scorecard.

Select a question number to see the original title, answer requirement,
search results, evidence and editorial limits. Select **With retry** to
inspect both lists. **BM25 test** switches to a comparison ranker and
leaves the book's search intact. The search links inside each card use
the repaired Wave 4 home page. A question link such as
`START-HERE.html#q-57` opens that question using the default method in
a new tab. The edition trend in each card always uses the original title.

## Source, scoring and rights

- [questions.json](questions.json) holds the external question titles,
  their API selection records, credit, author and source links, license,
  retry and answer requirement. See [SOURCES.md](SOURCES.md) for
  attribution and the meaning of the fields. The individual title
  licenses apply wherever the questions appear, including the export.
- [lock.json](lock.json) identifies the original four archived sites and
  locks the question file, protocol, budget and control. A new export of
  live questions can differ as votes, edits and display names change.
- [review.json](review.json) records the reasons and credited page
  passages. A missing page judgment in the scored pool earns zero. An
  anchor is a literal excerpt with whitespace normalized and case
  ignored on verification. It helps locate the explanation.
- [scores.json](scores.json) contains the grade for every task, edition
  and condition. `title` uses five grouped destinations, `first` only
  one, and `both` takes the better of two searches. A tie favors the
  original title, then the lower rank number. A `wider` finding has no
  effect on these grades. The pre-repair route was blocked in all four
  editions.
- In the extracted study, `scores.tsv` is the UTF-8 export for all 100
  questions. `routes.json` stores nine ordered lists per task, with
  source paths as stable keys. In order, these are the original title
  and retry for Waves 1, 2, 3 and 4, then the Wave 4 BM25 comparison.
  `browser.json` records the original, restored and rebuilt runs.
  `diagnostics.json` lists the missed answers, retry improvements,
  paired-comparison occurrences, Atlas appearances and BM25 changes.
- The extracted study includes the plan, incident and findings in
  `data/`. Two links in the unmodified plan refer to the checkout's
  role index and historical synthetic campaign. The plan is preserved
  for its recorded hash. The source register's local plan link is
  adjusted to the copy in the packet.

## Verify the extracted copy offline

Run this command in the directory containing `START-HERE.html` using
Python 3.11 or later. The checker uses only the standard library.

```powershell
python -B data/check_lexicon_questions_100.py --packet .
```

It verifies the file manifest, locked titles, recorded rankings, grade
counts, export, diagnostic totals, browser receipts and text anchors in
the repaired copy. It cannot rerun historical browsers, judge semantic
adequacy independently or certify publication. Use the adjacent ZIP
digest to check transfer integrity. Open files after extracting the ZIP.

## Reproduce from the repository

Use a clean checkout with the four preserved delivery folders alongside
it, named `Lexicon-Wave-1/site` through `Lexicon-Wave-4/site`. For the
archived targets `target/proof-set-sim-76` through `-79` inside the
checkout, omit `--packages ..` on all commands. The browser tests use the
repository's Playwright dependency in `browser/inspector` with Chromium.
The renderer uses PowerShell and Pandoc 3.9. Preserve historical bytes
and build into a separate directory. Generic rebuilds of old snapshots
can differ from the pinned original Windows builds.

The study's repaired build used clean commit
`93b1ce506b64182ddf6216427e732344fc97e9ce`. The later study tools and
documentation are separate. From the study checkout use the repaired
site in this packet as `--rebuilt`, or generate a fresh repaired site
in a clean checkout using the following command. The default repaired
site directory is `target/lexicon-questions-100/rebuilt`.

```powershell
./tools/render_proof_set.ps1 -Edition sim-79 -OutputDirectory target/lexicon-questions-100/rebuilt
```

The next commands regenerate ranked paths and browser receipts, compare
the frozen evidence, then write a new delivery into an unused path.

```powershell
python -B tests/test_lexicon_questions_100.py
node --test tests/lexicon_atlas.test.js tests/lexicon_search_shell.test.js
node tools/run_lexicon_questions_100.js --browser --packages .. --rebuilt target/lexicon-questions-100/rebuilt
python -B tools/check_lexicon_questions_100.py --packages ..
python -B tools/render_lexicon_questions_100.py --packages .. --output target/lexicon-questions-100/packet
node tools/check_lexicon_questions_100_browser.js target/lexicon-questions-100/packet
python -B tools/check_lexicon_questions_100.py --packet target/lexicon-questions-100/packet
```

Add `--zip target/lexicon-questions-100/Lexicon-100-Questions.zip`
to the packaging command for an archive and digest. The questions and
plan were frozen at `7a83071`, the search incident at `4222daa`, and
the evidence judgments at `1dbb5ae`. Reuse the existing questions for
regression checks. Use fresh questions for improvement claims.
