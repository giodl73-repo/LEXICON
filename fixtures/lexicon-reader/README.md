# Lexicon Reader · paired question replays

Start with the [result and role review](../../context/waves/2026-08-21-funded-domain-gap-roadmap/LEXICON-READER-REPAIR-RESULT.md).
The last 100 questions scored 7 direct answers, 14 partials and 79 misses
on full titles in sim-81. Both sets used for development now have 100
direct answers each. Keep these results separate.

## Read or reproduce the delivered study

Extract `Lexicon-Wave-4-Reader.zip` and open `START-HERE.html`. Select a
comparison, a search budget and a question. The first view shows the final
100. The work groups distinguish existing but overlooked answers, partial
help and missing coverage. Other reviewed passages can include evidence
from a newer edition or outside the budget. The page flags those cases.

For a reproducible example open the following path inside that folder.

`START-HERE.html?set=sim-81%2Fthird&method=combined&budget=title&n=32#detail`

This person is looking for the term for someone who benefits without
contributing. The answer in the public goods Table is at rank 11. Try
the earlier search by selecting the previous edition and switching to the
short query. Its fourth result contains the term. The question text and
the definition of a hit stay fixed throughout.

In the extracted folder use Python 3.10+ and Node.js 22+ to verify offline.

```text
python -B tools/package_lexicon_reader.py --packet
node tools/run_lexicon_reach.js --packet
node tools/run_lexicon_reader.js --packet
```

The Python command verifies the file inventory, questions, edition locks,
public selection records, browser receipts, passage anchors, summaries,
score exports and dashboard data. The two JavaScript commands reconstruct
5,600 ordered result lists in total and check exact title navigation.
The package includes the corrected sim-79 baseline in `before/`, sim-80
in `site/` and sim-81 in `lexicon/`. No dependency installation is needed
for this replay. External credit and source links need a connection.

## Interpret the files

| File | Contents |
|---|---|
| [next-work.tsv](next-work.tsv) | One row per final task with criterion, evidence disposition, question credit and limits |
| [outcomes.tsv](outcomes.tsv) | One row per stage, set, task, method and budget, with first credited rank of the best grade |
| [summary.json](summary.json) | Edition pins, matched changes for each budget, subject and task counts and the wider diagnosis |
| [Original record](../lexicon-questions-100/questions.json) | First 100 with [original assessments](../lexicon-questions-100/review.json) |
| [First repair](../lexicon-reach/edition-lock.json) | Original development repair and [new credits](../lexicon-reach/original-review.json) |
| [Second 100](../lexicon-reach/fresh-questions.json) | First unseen evaluation with [locked selection](../lexicon-reach/fresh-lock.json) and [review](../lexicon-reach/fresh-review.json) |
| [Final lock](edition-lock.json) | Revised product and the two prior replays including [additional credits](known-review.json) |
| [Final 100](third-questions.json) | [Source pool receipt](pools.json), [ordered decisions](third-lock.json) and [review](third-review.json) |

`original`, `fresh` and `third` are stable set names. Only `fresh` with
sim-80 and `third` with sim-81 are first unseen evaluations of the two
repairs. The final set was never used to develop the frozen product.
The [first plan](../../context/waves/2026-08-21-funded-domain-gap-roadmap/LEXICON-READER-REPAIR-PLAN.md)
and [follow-up](../../context/waves/2026-08-21-funded-domain-gap-roadmap/LEXICON-READER-FOLLOW-UP-PLAN.md)
specify eligibility and procedure. The original Windows discovery and
baseline remain in the [earlier record](../../context/waves/2026-08-21-funded-domain-gap-roadmap/LEXICON-100-QUESTIONS-RESULT.md).

Each stage compares `previous` with `combined`. The `ranking` control
uses revised search on earlier material. The `readings` control uses
earlier search on revised material. `bm25` uses the unchanged lexical
control on revised material. In the second stage `base` adds repaired
sim-79. `first` and `title` use one and five grouped results from the
full title. `retry` uses five on the short query alone. `both` allows
both attempts. All lists group up to the first 20 returned records.
On equal grades the title precedes the retry and the earlier result wins.
The earlier assessments are kept as written when viewing revised results.
Every positive credit requires a passage in that edition’s destination.
Only the highest grade on a single in-budget page counts.

Credits in the JSON are keyed by source path. The final export protects
spreadsheet-sensitive leading characters. The JSON strings remain the
authority for original titles, credits and licenses. The 300 titles retain
the Stack Exchange post licenses linked with each title. Retries and
requirements are editorial work. The packet contains no post bodies,
answers or unselected title queues. Identities of the 300 network accounts
are compared by pseudonymous keys to prevent repeats. This is a simulation,
with one AI reviewer and no observed human participants.

## Verify from the original build checkout

The frozen renderings and rank data live under `target/` and are deliberately
separate from Git. A clean source clone does not contain those build products.
Use the packet to replay without the original worktree. Rebuilding an
edition from a later commit will change its manifest identity.

```text
python -B -m unittest discover -s tests -p "test_lexicon*.py"
node --test tests/lexicon_atlas.test.js tests/lexicon_reader.test.js tests/lexicon_search_shell.test.js
python -B tools/check_lexicon_reader.py --private
node tools/run_lexicon_reach.js --check --browser
node tools/run_lexicon_reader.js --check --browser
node tools/exercise_lexicon_reader.js target/lexicon-reader/frozen
node tools/check_lexicon_atlas_browser.js target/lexicon-reader/frozen
python -B tools/package_lexicon_reader.py --output target/reader-export --zip target/reader-export.zip
node tools/exercise_lexicon_reader_review.js target/reader-export --all-widths
```

The private check needs the original selection queues. The browser checks
need the repository’s Playwright installation and Chromium. Use new output
paths each time. The earlier book archives and original study are immutable.
The portable replay validates the saved browser receipts and re-runs the
ranking code separately. The file digests support consistency checks.

The public repository is LEXICON. The product is Lexicon. A local checkout
can use `repos/knowledge-systems/factorium`. Historical Factorium and
Formarium imports are frozen. This internal revision authorizes no release.
