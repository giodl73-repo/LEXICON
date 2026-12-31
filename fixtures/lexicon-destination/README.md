# Comparing two editions of Lexicon

**Internal lookup simulation · 30 December 2026**

The fourth set is the test of transfer to unfamiliar titles. The first
three sets helped shape this edition. Set names are historical. In
particular, `fresh` is now a development set.

Open the [results](../../context/waves/2026-08-21-funded-domain-gap-roadmap/LEXICON-COLLECTION-WAVE-5-RESULT.md)
and [protocol](../../context/waves/2026-08-21-funded-domain-gap-roadmap/LEXICON-COLLECTION-WAVE-5-LOOKUP.md).
In the delivery, open `QUESTIONS.html` to change the sample, search method,
budget, grade or community and inspect the returned pages. Each item
has the credited title, link, author, license, minimum answer condition,
ranked groups and evidence for every credited page. The same information
is available as [outcomes](outcomes.tsv), [summaries](summary.json) and
[individual scores](scores.json).

## What changed

| Full title, first five groups | sim-81 direct | sim-82 direct | sim-82 partial | sim-82 miss |
|---|---:|---:|---:|---:|
| Original 100 | 100 | 100 | 0 | 0 |
| Second 100 | 100 | 100 | 0 | 0 |
| Third 100 | 7 | 100 | 0 | 0 |
| Fourth 100, held out | 2 | 3 | 20 | 77 |

This is a small comparison on popular public titles. It contains 400 credited
accounts, with five titles per community in each set. There were no user
sessions or interviews. Editorial judgments by the same AI that worked on the
books are subject to error. Titles can omit qualifications present in the
full post. Answers on the external sites play no part in the scoring key.
The question records preserve the original Stack Exchange links, author
attribution and individual Creative Commons licenses. The retry, minimum
criterion and assessments are editorial. The other text and code have
the terms in the repository licenses.

## Chain of evidence

| Step | Revision and record |
|---|---|
| Before editing | `c436734` records [the pools](pools.json), including per-community API addresses, source digests, exclusion counts and the ordered queue digest. |
| Clean proof | `933e074` produced sim-82. The earlier sim-81 came from `5dd32e1`. Search files belong to the edition being tested. |
| Before selecting test titles | `cd44504` seals [both editions](edition-lock.json), programs, [development passages](known-review.json), original judgments and replay results. |
| Before retrieving test results | `21b5f21` commits the [selection and skips](fourth-lock.json) and [100 tasks](fourth-questions.json) with an answer condition and one short retry each. |
| Before scoring | `27497f4` records [the review](fourth-review.json) after inspecting 1,150 question and destination pairs in path order with method and rank hidden. |
| After scoring | `c8782f2` preserves [the comparison lock](comparison-lock.json) and scores. The [diagnosis](diagnosis.json) and [next work](next-work.tsv) are later analysis. |

Each response list is limited to 20 records before grouping. A view maps to
its owner. Examine at most five groups per attempt. One page must supply
the answer. A partial page cannot borrow another page's evidence. The
best grade wins, with the earlier eligible result retained on ties. The
four budgets cover the first group on the original title, five on that
title, five on the retry, and the better of the two five-group attempts.
The post-score study may name other useful pages. Those pages receive
no additional credit.

The control programs reproduce both original search conditions, both
crossed combinations of material and ranking code, and a fixed BM25
control on the expanded material. The earlier sim-81 lists must agree
with their archived values. Only the two complete editions are reader
interfaces. The crossed conditions and BM25 are comparisons.

## Replay in an extracted copy

From the root of the delivery, with Python 3.11 or later and Node.js
(the build used Node 24), run

```powershell
python -B tools/verify_lexicon_collection.py --study
```

For just the comparison, the three commands below need no browser,
repository history, network access or unselected posts.

```powershell
node tools/run_lexicon_destination.js --packet
python -B tools/check_lexicon_destination.py --packet
python -B tools/analyze_lexicon_destination.py --packet
```

The first command uses the actual shipped JavaScript and compares
4,000 result lists with the frozen lists. The second verifies the
edition and protocol digests, past results, question selection record,
browser receipts and passage anchors, then checks the scores byte for
byte. The third regenerates the two TSVs and summary in memory. It also
repeats the diagnostic probes and checks each recorded lead.
The published selection record allows an audit of the chosen IDs,
order, skip reasons and counts. Verification of the actual source
queue requires the original private build inputs.

## Replay in the authoring checkout

Both clean proof directories must be present at
`target/lexicon-reader/frozen` and `target/proof-set-sim-82`. Keep the
original three sim-81 route files in `target/lexicon-reader` and the
four current sets of routes, browser receipts and catalog checks in
`target/wave5`. The delivery contains these under `previous`, `lexicon`,
`evidence/prior` and `evidence/queries`, respectively. Further changes to
book text, search or the comparison protocol require a new edition.

```powershell
node tools/run_lexicon_destination.js --check
python -B tools/check_lexicon_destination.py
python -B tools/analyze_lexicon_destination.py
```

With the project Playwright installation and Chromium, add
`--browser` to the Node command to repeat 1,600 typed searches and 800
links separately from the non-browser replay. In the original build
checkout, `--private` on the Python checker also verifies the raw
selection queue. Do not rerun the authoring or sealing steps for an
existing edition.

## Limits on use

The wider review uses one recorded expression per title to look for
additional pages outside the original review pool. The search excludes
the Atlas index and stops before source lists. A lack of matches cannot
establish that the answer is absent. See the rationale and next step for
each question, including the two cases where a direct passage deserves
a better route. Reusing the fourth titles to guide changes makes them
development material for any subsequent edition.

The public repository is `LEXICON`. The product is Lexicon. A historical
local checkout can be `repos/knowledge-systems/factorium`. Formarium and
Factorium imports remain frozen.
