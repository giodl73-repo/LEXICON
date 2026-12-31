# Can these dimensions be reconciled?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `reconcile-the-survey`

**For whom** · A building historian checking dimensions copied from a survey.

Fix the endpoints and units before comparing two routes to the same dimension. Compute their absolute difference in millimeters. Apply the tolerance stated for this drawing.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Span | Span represented | matches | Span being checked | — |
| Difference | Absolute difference | is at most | Permitted difference | millimeters |

**Where to stop** · Agreement can hide a shared error. A drawing check cannot clear a building for construction or certify its condition.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Does the fabric border length match the converted tape reading?](#perimeter-tape)

## Three bays

**Do the measured bays close within the drawing's four-millimeter allowance?**

The complete run is 6,000 mm. Three adjacent bays between the same marks total 5,994 mm. The survey plan sets a maximum difference of 4 mm.

| Competing reading | Initially | After the change |
|---|---|---|
| The bay chain closes under the plan. | rejected | selected |
| The difference exceeds the allowance. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Span | outer marks | outer marks | pass (unchanged) |
| Difference | 6 | 4 | fail → pass |

**Why these senses matter**

- Span · [survey baseline](../../tables/entries/survey-closure.md) — Both routes must end at the same marks.
- Difference · [closure discrepancy](../../tables/entries/survey-closure.md) — The sum falls six millimeters short.
- Context · [as built survey](../../tables/entries/architectural-representation.md) — The measured survey supplies dimensions for the building as found.

**Initial reading** · Six exceeds four. Keep the mismatch on the drawing.

**Change one input** · A field-book correction brings the chain total to 5,997 mm.

**Absolute difference** · 6 → 3. All other check inputs stay fixed.

**Revised reading** · The remaining 3 mm fits this plan. Shared measurement bias is still possible.

Trace `three-bays-initial` (incomplete) → `three-bays-revised` (complete).

## Paired liners

**Do the drawing and schedule agree on the finished opening?**

The detail appears to show 810 mm between finishes. The schedule gives 808 mm. The job allows a difference of 2 mm for the same span.

| Competing reading | Initially | After the change |
|---|---|---|
| The two finished dimensions agree within the stated limit. | selected | rejected |
| They describe different spans. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Span | finished faces | finished faces | pass → fail |
| Difference | 2 | 2 | pass (unchanged) |

**Why these senses matter**

- Span · [dimension endpoints](../../tables/entries/detail-dimension.md) — The schedule refers to the space after lining.
- Difference · [joint difference](../../tables/entries/detail-dimension.md) — The absolute numerical difference is two.
- Context · [specification](../../tables/entries/requirement-specification-verification-validation.md) — The schedule supplies the specified span for comparison.

**Initial reading** · The difference is on the boundary, which the rule permits.

**Change one input** · A clear copy shows the 810 mm dimension ends at the frame faces before lining.

**Span represented** · finished faces → frame faces. All other check inputs stay fixed.

**Revised reading** · The two numbers still differ by two. The comparison no longer checks finished clearance.

Trace `paired-liners-initial` (complete) → `paired-liners-revised` (incomplete).

## Short bar

**Can the reduced sheet support the north wall length?**

The wall runs vertically on the page. A horizontal test recovers a known dimension with 1 mm error. The brief permits 3 mm. The vertical test has no result.

| Competing reading | Initially | After the change |
|---|---|---|
| The north wall scale has been confirmed. | unresolved | unresolved |
| The sheet is stretched vertically. | unresolved | unresolved |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Span | horizontal | vertical | fail → pass |
| Difference | **unknown** | 3 | unresolved (unchanged) |

**Why these senses matter**

- Span · [scale direction](../../tables/entries/drawing-scale.md) — A check along the wall is needed to detect distortion in that direction.
- Difference · [scale residual](../../tables/entries/drawing-scale.md) — The vertical residual has to be measured separately.
- Context · [scale fidelity](../../tables/entries/facsimile-reproduction.md) — A copy can preserve shape along one axis better than the other.

**Initial reading** · The horizontal test supplies no evidence of the vertical error.

**Change one input** · The correct vertical control points are located, but the image cuts off the end of the bar.

**Span represented** · horizontal → vertical. All other check inputs stay fixed.

**Revised reading** · The control now has the right direction. Neither the scale nor a distortion magnitude can be established.

Trace `short-bar-initial` (incomplete) → `short-bar-revised` (incomplete).

## Perimeter tape

**Does the fabric border length match the converted tape reading?**

A pattern lists 2.40 meters around the entire cloth. A transcribed tape reading gives 2,398 mm for the same boundary. The maker allows 2 mm.

| Competing reading | Initially | After the change |
|---|---|---|
| The readings agree within the allowance. | selected | rejected |
| The converted difference exceeds it. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Span | whole boundary | whole boundary | pass (unchanged) |
| Difference | 2 | 2 | pass → fail |

**Why these senses matter**

- Span · [perimeter](../../tables/entries/geometric-measure.md) — A perimeter uses the complete edge circuit.
- Difference · [unit conversion](../../tables/entries/quantity-value-unit-conversion.md) — Converting 2.40 meters gives 2,400 millimeters before subtraction.
- Context · [survey baseline](../../tables/entries/survey-closure.md) — A survey baseline also needs an explicit start and finish, even if they coincide.

**Initial reading** · Both readings refer to the same circuit and differ by two millimeters.

**Change one input** · The maker switches to a border pattern requiring agreement within 1 mm. Both length records stay fixed.

**Permitted difference** · 2 → 1. All other check inputs stay fixed.

**Revised reading** · A two-millimeter discrepancy falls outside the tighter allowance. The change in the verdict comes from the brief.

Trace `perimeter-tape-initial` (complete) → `perimeter-tape-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
