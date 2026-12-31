# Lexicon access review · sim-82

Lexicon is the active product. Its public repository is `LEXICON`. A
historical local checkout is `repos/knowledge-systems/factorium`. Formarium
and Factorium imports are frozen.

Read the [registered plan](../../context/waves/2026-08-21-funded-domain-gap-roadmap/LEXICON-OCTAVO-PLAN-REVIEW.md)
and [result review](../../context/waves/2026-08-21-funded-domain-gap-roadmap/LEXICON-OCTAVO-RESULT-REVIEW.md)
before using these internal comparisons. The implementing assistant made
the judgments. The 500 credited accounts identify public question authors
across five sets. They did not participate as readers.

## What is fixed

| Order | Local commit | Evidence |
| --- | --- | --- |
| Plan | `1ab136e06a11e3ec7ed4c59fe416d8c2ac214c2b` | Scope, sampling, budget and grading |
| Selection | `591b49c67db075a2b1d81f42dcc97e802fb2068b` | [Decisions](selection-lock.json), [fifth titles](fifth-questions.json), retries and minimum answers |
| Retrieval | `6d0862dffd23b9e83d81b8761561faf3b8776a81` | [Ranked routes](routes.json) before review |
| Judgment | `b088d19234d6e2b8a876547d9289529029f498c5` | [Screening notes and passages](judgments.json) before totals |

Both sets use the [same snapshot](../lexicon-destination/pools.json). The
[earlier tasks](../lexicon-destination/fourth-questions.json) retain their
original wording and criteria. The fresh selection starts at rank 51.
The queue omits ineligible records, so a gap between consecutive ranks
can precede editorial screening. Reasoned exclusions are in the selection
lock. Keep the unselected queue outside the tracked evaluation.

Every question includes its public Stack Exchange post, author, profile
and applicable CC BY-SA license. Preserve that attribution and license with
the titles. Retries shorten those titles. Requirements, grading notes and
comparisons are editorial additions. The report is local, uses absolute
links to this computer's files and should be rebuilt on another computer.

## Reproduce

Use Python 3.12, Node.js and the extracted Wave 5 distribution. Set the
environment variables below to the folder with the book's `search-index.json`,
the Lexicon folder on the mounted Drive and Octavo's `catalog/lexicon`
folder, respectively. The core check uses no browser or live service.
The optional `--queue` and `--previous` paths validate against the local
unselected queue and prior full route log.

```powershell
python -B tools/check_lexicon_octavo.py --book $env:LEXICON_SITE --drive $env:LEXICON_DRIVE --catalog $env:LEXICON_CATALOG
python -B tools/trace_lexicon_finder.py --drive $env:LEXICON_DRIVE
python -B tools/lexicon_octavo_report.py --book $env:LEXICON_SITE --drive $env:LEXICON_DRIVE --catalog $env:LEXICON_CATALOG --output $env:LEXICON_REPORT
```

The trace uses Playwright with Chromium or Edge. The report needs a new
output filename and the optional companion. Open the result locally after
creation. It presents [the four comparisons](scores.json), full title and
retry results, accepted excerpts, authorship, direct links and separate
known-page checks. Select a method and a question to inspect its evidence.

To reproduce the original retrieval itself, run connected desktop Folio
`a478972b7331df21e62869e2b3646e54d9085efc` at private Octavo registration
`48543373d40eed318cd618ffb2fb033216af7eb4`. The collector checks that exact
snapshot. Its default port is 8812. The browser and the local Folio server
receive the title queries. All four methods share the same title list.

```powershell
python -B tools/collect_lexicon_octavo.py --book $env:LEXICON_SITE --drive $env:LEXICON_DRIVE
```

The additive question finder belongs to Octavo
`af8b3499d3e48929756579735971f02bbf56930c`. Its generator reads the
sealed ZIP and existing Drive index, checks edition pins and emits a
separate HTML file. The browser trace replays all 500 titles through the
displayed search form. For the first three sets, it looks for the exact
direct destination of the Wave 5 search. For the other two, it checks
direct pages from the frozen review and prior post-score diagnosis.
It validates each target's existing excerpt ignoring case and punctuation.
A whole guide is never credited to one of its components. The
[finder trace](finder-check.json) is a regression check after development.
It excludes unjudged destinations and cannot establish fresh accuracy.
