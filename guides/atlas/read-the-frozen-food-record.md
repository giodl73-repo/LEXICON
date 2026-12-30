# What does this freezer observation establish?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `read-the-frozen-food-record`

**For whom** · A household or store reviewing a package date or a change in quality.

Identify the observation and the precise claim being made from it. Check the storage history and comparison evidence required for that claim. Keep decisions about safe handling separate from the diagnosis of quality change.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Claim | Question the observation addresses | matches | Question the report asks | — |
| Record | Information established | covers every item in | History this interpretation needs | — |

**Where to stop** · A date, smell or visible defect cannot certify the safety of an individual item. For a suspected interruption or an uncertain history, use current official guidance for the specific food and event.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Can the damaged-crate count support the lot’s appearance grade?](#crate-score)

## Freezer card

**Does the card support this quality-rotation decision?**

A store rotates a frozen product using the producer’s best-quality window under continuous specified freezing. The printed card clearly identifies a quality date. Part of the temperature history is unavailable.

| Competing reading | Initially | After the change |
|---|---|---|
| The lot has the record required by the rotation plan. | unresolved | selected |
| The lot requires a separate history review. | unresolved | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Claim | quality planning | quality planning | pass (unchanged) |
| Record | **unknown** | continuous specified storage, complete lot record | unresolved → pass |

**Why these senses matter**

- Claim · [label language](../../tables/entries/frozen-quality-date.md) — The label refers to the producer’s quality window.
- Record · [temperature continuity](../../tables/entries/frozen-quality-date.md) — The plan applies only to lots with that documented history.
- Context · [quality loss](../../tables/entries/postharvest-loss.md) — Quality loss can occur without any change in the mass recorded at intake.

**Initial reading** · The date fits the task but the storage basis remains unresolved.

**Change one input** · A second logger and complete lot file establish the missing interval under the specified conditions.

**Information established** · **unknown** → continuous specified storage, complete lot record. All other check inputs stay fixed.

**Revised reading** · The lot qualifies for this rotation rule. The comparison makes no independent safety determination.

Trace `freezer-card-initial` (incomplete) → `freezer-card-revised` (complete).

## Wrapper corner

**Does the patch pattern support localized freezer drying?**

The quality report records a dry pale area. A photograph shows the loose corner of the wrapper over that same area, while the tightly wrapped region is unaffected.

| Competing reading | Initially | After the change |
|---|---|---|
| The comparison supports a local exposure explanation. | selected | rejected |
| The recorded pattern fails to link the patch to exposure. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Claim | surface quality | surface quality | pass (unchanged) |
| Record | loose corner, matching patch, covered comparison | loose corner, matching patch, covered comparison | pass → fail |

**Why these senses matter**

- Claim · [quality effect](../../tables/entries/freezer-burn.md) — The claim concerns appearance and texture, independent of any safety inference.
- Record · [surface exposure](../../tables/entries/freezer-burn.md) — The local comparison links the defect to the packaging difference.
- Context · [enclosure boundary](../../tables/entries/exhibit-enclosure.md) — An enclosure boundary controls where material can cross into a surrounding space.

**Initial reading** · The alignment supports the drying account, though other causes remain possible.

**Change one input** · The photograph is reoriented from its registration marks. The dry patch is under intact wrapping on the other side.

**Information established** · loose corner, matching patch, covered comparison → loose corner, covered comparison. All other check inputs stay fixed.

**Revised reading** · The proposed link to that loose corner loses its evidence.

Trace `wrapper-corner-initial` (complete) → `wrapper-corner-revised` (incomplete).

## Berry trial

**Does the berry comparison isolate freezing rate for the texture claim?**

A trial uses matched ripe berries, equal portions and a common thaw endpoint. The records confirm different freezing rates. The slower group is softer inside.

| Competing reading | Initially | After the change |
|---|---|---|
| The history supports a comparison of internal texture by freezing rate. | selected | rejected |
| The histories do not separate freezing rate. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Claim | internal texture | internal texture | pass (unchanged) |
| Record | matched fruit, different rates, same endpoint | matched fruit, different rates, same endpoint | pass → fail |

**Why these senses matter**

- Claim · [thaw comparison](../../tables/entries/freeze-texture.md) — The trial compares the texture of the thawed flesh.
- Record · [freezing rate](../../tables/entries/freeze-texture.md) — These controls keep the observed texture contrast tied to the freezing comparison.
- Context · [phase status](../../tables/entries/plant-phenophase.md) — Ripeness at the start can influence firmness after thawing.

**Initial reading** · The pattern is compatible with rate-related damage. It does not measure crystal size.

**Change one input** · A timing correction shows the two portions froze at the same rate.

**Information established** · matched fruit, different rates, same endpoint → matched fruit, same rates, same endpoint. All other check inputs stay fixed.

**Revised reading** · The texture difference now needs another explanation.

Trace `berry-trial-initial` (complete) → `berry-trial-revised` (incomplete).

## Crate score

**Can the damaged-crate count support the lot’s appearance grade?**

The grader applies an appearance rule. Inspectors sampled crates by the specified plan, using the contract’s definition of visible damage. The count sheet lacks a link to the current lot.

| Competing reading | Initially | After the change |
|---|---|---|
| The count is eligible evidence for this lot’s appearance review. | unresolved | rejected |
| The count belongs to another lot. | unresolved | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Claim | appearance quality | appearance quality | pass (unchanged) |
| Record | **unknown** | planned sample, current lot, contract definition | unresolved → fail |

**Why these senses matter**

- Claim · [quality loss](../../tables/entries/postharvest-loss.md) — The defect affects grade and is recorded separately from weight loss.
- Record · [inspection sample](../../tables/entries/produce-lot-grade.md) — A valid inspection sample must come from the lot being graded.
- Context · [quality effect](../../tables/entries/freezer-burn.md) — The observed quality effect must correspond to the criterion being scored.

**Initial reading** · The criterion fits. Lot identity remains unresolved.

**Change one input** · A recovered tag ties the sample to yesterday’s shipment.

**Information established** · **unknown** → planned sample, other lot, contract definition. All other check inputs stay fixed.

**Revised reading** · The sample cannot establish the current lot’s grade.

Trace `crate-score-initial` (incomplete) → `crate-score-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
