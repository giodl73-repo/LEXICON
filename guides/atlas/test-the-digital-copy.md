# Which quality claim does the digital copy pass?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `test-the-digital-copy`

**For whom** · A digitization editor checking a small set of sampled pages.

Define one opportunity for error and count successes under that definition. Divide by the number checked. Compare the resulting percentage with the local target for this particular task.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Basis | Item counted | matches | Item in the brief | — |
| Share | Share meeting the criterion | is at least | Minimum acceptable share | percent |

**Where to stop** · A sample check cannot certify all pages. Retain the denominator, reference copy and error definition when passing the result to another team.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Does the reading terminal meet its opening-hours availability target?](#library-hours)

## Wide atlas

**Did the sample meet the native capture target on nine pages out of ten?**

The brief requires at least 90 percent of pages at the target density before enlargement. A spreadsheet reports nine of ten passes using delivered files.

| Competing reading | Initially | After the change |
|---|---|---|
| The sample meets the native capture condition. | rejected | selected |
| The audit used the wrong generation. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | delivery files | native pages | fail → pass |
| Share | 90 | 90 | pass (unchanged) |

**Why these senses matter**

- Basis · [capture evidence](../../tables/entries/scan-sampling.md) — Only original capture dimensions count here.
- Share · [sampling audit](../../tables/entries/scan-sampling.md) — Nine passes out of ten reach the minimum.
- Context · [preservation master](../../tables/entries/preservation-surrogate.md) — A preservation master has a different role from a viewer's derivative.

**Initial reading** · The percentage fits but refers to the delivery copies.

**Change one input** · Logs for the ten original scans independently confirm nine captures at the required sampling density.

**Item counted** · delivery files → native pages. All other check inputs stay fixed.

**Revised reading** · The native sample passes at 90 percent. The result leaves actual detail resolution open.

Trace `wide-atlas-initial` (incomplete) → `wide-atlas-revised` (complete).

## News column

**Does the newspaper column meet the exact-word requirement?**

A checked column contains 100 aligned words. The first pass reports 96 exact matches. The local target is at least 95 percent.

| Competing reading | Initially | After the change |
|---|---|---|
| The column meets the word target. | selected | rejected |
| Too many words differ from the reference. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | whole words | whole words | pass (unchanged) |
| Share | 96 | 95 | pass → fail |

**Why these senses matter**

- Basis · [ocr unit](../../tables/entries/ocr-accuracy.md) — The audit counts each aligned word once.
- Share · [word match rate](../../tables/entries/ocr-accuracy.md) — With one hundred words the number of exact matches is also the percentage.
- Context · [retrieval hit](../../tables/entries/retrieval-effectiveness.md) — A misspelled word can affect a search hit even in a strong transcript.

**Initial reading** · Ninety-six exact matches exceed the minimum.

**Change one input** · The publisher raises the minimum for the searchable edition to 98 percent exact matches.

**Minimum acceptable share** · 95 → 98. All other check inputs stay fixed.

**Revised reading** · The unchanged column falls two percentage points short under the new rule. The error count has not risen.

Trace `news-column-initial` (complete) → `news-column-revised` (incomplete).

## Crossed gutter

**Does the export preserve at least four of five expected jumps?**

An editor checks five directed links in the approved reading order. A summary reports four of five matched blocks. Its column for transitions is blank.

| Competing reading | Initially | After the change |
|---|---|---|
| The summary establishes the link target. | rejected | rejected |
| The target remains unverified. | selected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | blocks | directed links | fail → pass |
| Share | **unknown** | 80 | unresolved (unchanged) |

**Why these senses matter**

- Basis · [reading transition](../../tables/entries/page-reading-order.md) — Correctly identified blocks can still appear out of order.
- Share · [transition score](../../tables/entries/page-reading-order.md) — Four out of five required jumps correspond to eighty percent.
- Context · [passage window](../../tables/entries/indexing-retrieval-unit.md) — A text window can join unrelated material when the order is wrong.

**Initial reading** · The units differ and no link score is present.

**Change one input** · A second form names the five directed links correctly. Its score column is still blank.

**Item counted** · blocks → directed links. All other check inputs stay fixed.

**Revised reading** · The right units are now specified. The number of correct jumps remains unknown.

Trace `crossed-gutter-initial` (incomplete) → `crossed-gutter-revised` (incomplete).

## Library hours

**Does the reading terminal meet its opening-hours availability target?**

The library requires access in 98 percent of scheduled minutes. Two minutes of a 100-minute opening period were lost to one outage. The report uses scheduled minutes.

| Competing reading | Initially | After the change |
|---|---|---|
| The period meets the target. | selected | rejected |
| The outage pushes availability below the threshold. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | scheduled minutes | scheduled minutes | pass (unchanged) |
| Share | 98 | 98 | pass → fail |

**Why these senses matter**

- Basis · [availability](../../tables/entries/dependability-reliability-availability-resilience.md) — Only promised service time belongs in this calculation.
- Share · [outage](../../tables/entries/fault-defect-error-failure-incident-outage.md) — Two unavailable minutes leave 98 of the scheduled 100.
- Context · [transition score](../../tables/entries/page-reading-order.md) — The denominator defines what each success contributes to the total.

**Initial reading** · Availability reaches the inclusive limit despite the outage.

**Change one input** · The outage log extends the incident by one minute within the same opening period.

**Share meeting the criterion** · 98 → 97. All other check inputs stay fixed.

**Revised reading** · The period now has 97 accessible minutes and falls below target.

Trace `library-hours-initial` (complete) → `library-hours-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
