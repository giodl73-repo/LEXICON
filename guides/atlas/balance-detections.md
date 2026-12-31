# Does this decision rule find enough without flagging too much?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `balance-detections`

**For whom** · A reviewer balancing detections against the cost of investigating false alarms.

Fix the test set, the reference judgments and the threshold. Count correct detections among actual positives and false alarms among actual negatives. Check both counts against the limits set for that particular panel.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Hits | Confirmed detections | is at least | Required detections | items |
| Alarms | Confirmed false alarms | is at most | False alarms allowed | items |

**Where to stop** · Counts belong to the stated panel. A new mix of positives and negatives can change the burden of review. A different response criterion can move both counts.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Quiet trials

**Does the listener meet the study's two practice targets?**

The test contains 20 tones and 20 silent trials. The record shows 17 detected tones and four reports in silence. Practice requires at least 16 hits and at most three false alarms.

| Competing reading | Initially | After the change |
|---|---|---|
| The listener meets both targets. | rejected | selected |
| Extra reports on silent trials prevent a pass. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Hits | 17 | 16 | pass (unchanged) |
| Alarms | 4 | 3 | fail → pass |

**Why these senses matter**

- Hits · [observer hit](../../tables/entries/signal-detection.md) — The hit target counts correct reports on tone trials.
- Alarms · [observer false alarm](../../tables/entries/signal-detection.md) — Reports on silent trials have their own allowance.
- Context · [stimulus](../../tables/entries/perception-sensation-appearance-illusion-hallucination.md) — The presentation log establishes when a tone was present.

**Initial reading** · The listener clears the hit minimum and misses the false-alarm limit by one.

**Change one input** · A review finds a duplicate button event on a single silent trial. The trial-level count falls to three.

**Confirmed false alarms** · 4 → 3. All other check inputs stay fixed.

**Revised reading** · The corrected counts meet both local targets. They cannot by themselves distinguish a criterion shift from a sensitivity change.

Trace `quiet-trials-initial` (incomplete) → `quiet-trials-revised` (complete).

## Archive shortlist

**Does the archive search meet the curator's retrieval contract?**

The reviewed collection has 24 relevant cards. A search returns 21 of them plus five irrelevant cards. The curator requires 20 hits and permits five irrelevant returns.

| Competing reading | Initially | After the change |
|---|---|---|
| The shortlist meets both requirements. | selected | rejected |
| The irrelevant cards exceed the available review capacity. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Hits | 21 | 20 | pass (unchanged) |
| Alarms | 5 | 5 | pass → fail |

**Why these senses matter**

- Hits · [retrieval hit](../../tables/entries/retrieval-effectiveness.md) — The target refers to distinct relevant cards in the judged set.
- Alarms · [irrelevant return](../../tables/entries/retrieval-effectiveness.md) — Five extra cards use the entire review allowance.
- Context · [information need](../../tables/entries/search-relevance.md) — The curator specified which subject and collection the judgment concerns.

**Initial reading** · The shortlist passes exactly at the limit for irrelevant cards. Three relevant cards still lie outside it.

**Change one input** · The curator loses a review slot and reduces the allowance to four irrelevant cards.

**False alarms allowed** · 5 → 4. All other check inputs stay fixed.

**Revised reading** · The same results now miss the capacity requirement. The search's precision and recall have stayed fixed.

Trace `archive-shortlist-initial` (complete) → `archive-shortlist-revised` (incomplete).

## Parcel flags

**Can the sorter qualify while some of the review labels are unknown?**

A locked evaluation panel contains 30 oversized and 70 ordinary parcels. The current sorter flags 26 confirmed oversized parcels. The false-alarm column has not been reconciled. The contract requires 27 detections and allows six false alarms.

| Competing reading | Initially | After the change |
|---|---|---|
| The sorter can be approved on current performance. | rejected | rejected |
| The detection shortfall already rules out approval. | selected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Hits | 26 | 27 | fail (unchanged) |
| Alarms | **unknown** | 6 | unresolved → pass |

**Why these senses matter**

- Hits · [true positive cell](../../tables/entries/classification-threshold.md) — The known true positives fall short on the fixed panel.
- Alarms · [false positive cell](../../tables/entries/classification-threshold.md) — The review needs a separate count of flagged ordinary parcels.
- Context · [threshold](../../tables/entries/control-monitoring-response.md) — The score threshold was fixed before scoring the panel.

**Initial reading** · The missing column leaves one check open. Its best possible value cannot create a twenty-seventh detection.

**Change one input** · The reconciled register shows that four ordinary parcels were flagged.

**Confirmed false alarms** · **unknown** → 4. All other check inputs stay fixed.

**Revised reading** · Four false alarms meet the allowance. The sorter still misses its detection target by one.

Trace `parcel-flags-initial` (incomplete) → `parcel-flags-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
