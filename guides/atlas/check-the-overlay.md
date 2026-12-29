# Is the overlay precise enough for the stated use?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `check-the-overlay`

**For whom** · A map librarian supervising a historical overlay exercise.

Name the reference feature and identify an independent check on its location. Measure the separation in ground meters. Compare that separation with the project's inclusive maximum.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Control | Feature used for the check | matches | Feature required by the comparison | — |
| Offset | Separation on the ground | is at most | Maximum permitted separation | meters |

**Where to stop** · The test concerns the stated feature and tolerance. It cannot certify every location on a historical map, establish a property line or date a change on the ground.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Does the survey put the peg within three meters of its reference?](#survey-peg)

## Abbey corner

**Does the overlay pass the twelve-meter independent corner check?**

A stable corner lies 9 m from its reference after fitting. The control sheet lists it as a point used for the fit. The exercise requires a withheld corner and allows 12 m.

| Competing reading | Initially | After the change |
|---|---|---|
| The sheet supplies an independent pass. | rejected | selected |
| The fit reused the test point. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Control | fitted corner | withheld corner | fail → pass |
| Offset | 9 | 12 | pass (unchanged) |

**Why these senses matter**

- Control · [independent checkpoint](../../tables/entries/map-georeferencing.md) — A fitted point cannot supply the independent comparison.
- Offset · [map tie](../../tables/entries/map-georeferencing.md) — The reported separation is small enough if it belongs to the right check.
- Context · [measurement accuracy](../../tables/entries/measurement-quality.md) — A test of closeness needs an appropriate reference.

**Initial reading** · The nine-meter offset falls within tolerance, but the fit used this point.

**Change one input** · A correction shows that a different courtyard corner was fitted. The measured one was withheld.

**Feature used for the check** · fitted corner → withheld corner. All other check inputs stay fixed.

**Revised reading** · The independent check passes at this corner. Other areas remain untested.

Trace `abbey-corner-initial` (incomplete) → `abbey-corner-revised` (complete).

## Mill pin

**Does the mapped entrance to the mill meet the project's accuracy requirement?**

The mapped entrance is 8 m from a surveyed doorway. The record identifies the same doorway on both sheets. The project accepts differences through 10 m.

| Competing reading | Initially | After the change |
|---|---|---|
| The location fits the local tolerance. | selected | rejected |
| The measured difference exceeds it. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Control | entrance | entrance | pass (unchanged) |
| Offset | 8 | 10 | pass → fail |

**Why these senses matter**

- Control · [position reference](../../tables/entries/map-position-uncertainty.md) — A building centroid would test another location.
- Offset · [location error](../../tables/entries/map-position-uncertainty.md) — The discrepancy must be expressed in ground distance.
- Context · [symbol displacement](../../tables/entries/map-generalization.md) — An offset icon may need a leader line to recover the intended location.

**Initial reading** · The matched entrance falls within the stated tolerance.

**Change one input** · The project adopts a larger scale for the site plan and sets a five-meter tolerance for the same entrance.

**Maximum permitted separation** · 10 → 5. All other check inputs stay fixed.

**Revised reading** · The same eight-meter difference now exceeds the project's allowance. The doorway has not moved.

Trace `mill-pin-initial` (complete) → `mill-pin-revised` (incomplete).

## Margin mile

**Do the neighboring sheets meet within five meters along their frames?**

An overlay uses two trimmed scan edges. The apparent separation is 2 m at a grid tick. The specification calls for a comparison at the neatlines.

| Competing reading | Initially | After the change |
|---|---|---|
| The measurement checks the specified frames. | rejected | selected |
| The measurement uses the wrong edges. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Control | scan edges | neatlines | fail → pass |
| Offset | 2 | 5 | pass (unchanged) |

**Why these senses matter**

- Control · [neatline edge](../../tables/entries/map-neatline.md) — The comparison concerns geographic frames inside the sheets.
- Offset · [sheet join](../../tables/entries/map-neatline.md) — The tick supplies a local check at the join.
- Context · [significant property](../../tables/entries/preservation-surrogate.md) — A frame can be a significant property of a preserved map.

**Initial reading** · The small gap is measured on the crop, which need not be the map frame.

**Change one input** · The originals show the same 2 m gap at the identified neatlines after registration.

**Feature used for the check** · scan edges → neatlines. All other check inputs stay fixed.

**Revised reading** · The join meets the five-meter test at the tick. The rest of the seam still needs checking.

Trace `margin-mile-initial` (incomplete) → `margin-mile-revised` (complete).

## Survey peg

**Does the survey put the peg within three meters of its reference?**

Two readings of a peg lie one meter apart. The comparison allows a three-meter position error. The report also quotes an uncertainty of three meters. It omits a verified reference position.

| Competing reading | Initially | After the change |
|---|---|---|
| The readings establish an error within the allowance. | rejected | selected |
| Only repeatability has been checked. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Control | second reading | verified reference | fail → pass |
| Offset | 1 | 3 | pass (unchanged) |

**Why these senses matter**

- Control · [measurement error](../../tables/entries/measurement-quality.md) — Two readings can share the same bias.
- Offset · [measurement uncertainty](../../tables/entries/probability-risk-uncertainty.md) — The exercise compares an observed separation with a local tolerance. The uncertainty statement alone cannot supply the error.
- Context · [location error](../../tables/entries/map-position-uncertainty.md) — A reported separation needs a named reference point.

**Initial reading** · One meter is the repeat difference. The reference error remains unknown.

**Change one input** · A separate survey supplies the verified position. The reading is also one meter from that point.

**Feature used for the check** · second reading → verified reference. All other check inputs stay fixed.

**Revised reading** · The one-meter error passes the stated tolerance. Uncertainty describes the spread of values attributable to the measurement, independently of that verdict.

Trace `survey-peg-initial` (incomplete) → `survey-peg-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
