# Does this instrument measure the distance the drawing needs?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `set-the-measurement-zero`

**For whom** · A technician comparing a water-level readout with an independent staff reading.

Define the endpoints of the reported distance and trace the conversion from the sensor to those endpoints. Compare the result with an independent reference in the same units, using the stated tolerance.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Datum | Reference of reported distance | matches | Reference of comparison | — |
| Error | Absolute difference from independent reading | is at most | Allowed discrepancy for this test | millimeters |

**Where to stop** · A single matching point cannot establish full-range accuracy. Verify other levels and operating conditions before generalizing.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Level offset

**Does the floor-referenced level agree with the staff?**

Both readings refer to the floor. At one instant the corrected sensor gives 800 millimeters and the staff 806. This trial allows five millimeters of discrepancy.

| Competing reading | Initially | After the change |
|---|---|---|
| The pair meets the trial agreement limit. | rejected | selected |
| The readings differ more than allowed. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Datum | floor | floor | pass (unchanged) |
| Error | 6 | 5 | fail → pass |

**Why these senses matter**

- Datum · [installation zero](../../tables/entries/level-transducer-datum.md) — The bracket correction has already put both heights on the staff datum.
- Error · [staff comparison](../../tables/entries/level-transducer-datum.md) — The absolute difference is six millimeters.
- Context · [survey baseline](../../tables/entries/survey-closure.md) — A stable survey reference connects the installation to later checks.

**Initial reading** · The common zero is correct but the discrepancy exceeds the allowance by a millimeter.

**Change one input** · A synchronized second reading gives 800 and 804 millimeters.

**Absolute difference from independent reading** · 6 → 4. All other check inputs stay fixed.

**Revised reading** · That point meets the tolerance. The first discrepancy remains part of the record.

Trace `level-offset-initial` (incomplete) → `level-offset-revised` (complete).

## Channel echo

**Can this range check be accepted as a comparison of total depth?**

A probe sits 200 millimeters under the waterline. Its 3,000-millimeter range becomes a corrected surface depth of 3,200. A staff shows 3,210. The comparison sheet labels the corrected column as range below probe.

| Competing reading | Initially | After the change |
|---|---|---|
| The comparison sheet is consistent with the surface-depth check. | rejected | selected |
| The column still declares a different datum. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Datum | probe | surface | fail → pass |
| Error | 10 | 15 | pass (unchanged) |

**Why these senses matter**

- Datum · [transducer origin](../../tables/entries/echo-ranging.md) — A corrected total depth must be labeled from the surface.
- Error · [range correction](../../tables/entries/echo-ranging.md) — The corrected number is ten millimeters from the staff, within the trial allowance.
- Context · [propagation path](../../tables/entries/sound-audition.md) — A round trip starts and ends at the probe even when the report uses the surface.

**Initial reading** · The numbers agree within tolerance but the published datum is misleading.

**Change one input** · The technician verifies the offset calculation and relabels the corrected column surface depth.

**Reference of reported distance** · probe → surface. All other check inputs stay fixed.

**Revised reading** · The corrected report now matches the intended distance and the tolerance.

Trace `channel-echo-initial` (incomplete) → `channel-echo-revised` (complete).

## Extra digit

**Does the new display satisfy the accuracy trial?**

A display now shows tenths of a millimeter. With the correct mechanical zero, it reports 507.0 for a 500.0-millimeter standard. The trial permits three millimeters.

| Competing reading | Initially | After the change |
|---|---|---|
| The gauge agrees with the reference within the allowed error. | rejected | selected |
| Display detail masks an excessive discrepancy. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Datum | mechanical zero | mechanical zero | pass (unchanged) |
| Error | 7 | 3 | fail → pass |

**Why these senses matter**

- Datum · [display datum](../../tables/entries/instrument-resolution.md) — Both standard and display use the same origin.
- Error · [reference deviation](../../tables/entries/instrument-resolution.md) — The seven-millimeter deviation exceeds three even with a finer display.
- Context · [instrument resolution](../../tables/entries/measurement-quality.md) — Instrument resolution concerns the smallest distinguishable increment.

**Initial reading** · The extra digit leaves the observed discrepancy too large.

**Change one input** · After offset calibration the same standard gives 502.0 millimeters.

**Absolute difference from independent reading** · 7 → 2. All other check inputs stay fixed.

**Revised reading** · This point passes the comparison. Check other levels before accepting the range.

Trace `extra-digit-initial` (incomplete) → `extra-digit-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
