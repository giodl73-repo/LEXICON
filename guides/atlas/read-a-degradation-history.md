# Which history could account for the observed damage?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `read-a-degradation-history`

**For whom** · A materials reviewer deciding what an inspection record can support.

Distinguish the observed change from its proposed mechanism. Reconstruct the exposure history and look for a measurement that distinguishes a competing account. Preserve the original inspection boundary and report any unresolved gap.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| History | Documented parts of the exposure history | covers every item in | Parts required for this comparison | — |
| Ambiguity | Known competing explanations or measurement defects | shares nothing with | Issues the specific claim requires resolved | — |

**Where to stop** · These distinctions help interpret records. They cannot diagnose a live structure, certify remaining life or replace an engineering assessment.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Repeated loads

**Can the archive compare repeated exposure for two otherwise matched details?**

Each file contains a peak and cycle counts. Only the first includes lower stress values, so the second range is unknown. The records concern identical detail classes and contain no exceptional event.

| Competing reading | Initially | After the change |
|---|---|---|
| Both histories are ready for a stress-range comparison. | rejected | selected |
| A missing lower value leaves one range undetermined. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| History | peaks, counts | peaks, counts, lower values | fail → pass |
| Ambiguity | none found | different details, exceptional load | pass (unchanged) |

**Why these senses matter**

- History · [cyclic stress range](../../tables/entries/fatigue-loading.md) — The upper and lower values determine each stress range.
- Ambiguity · [fatigue detail](../../tables/entries/fatigue-loading.md) — The comparison holds detail type and event class constant.
- Context · [stress](../../tables/entries/matter-load-measure.md) — A maximum stress alone cannot describe a repeated swing.

**Initial reading** · The records support a count comparison. The range comparison requires the second set of lower values.

**Change one input** · The original second trace supplies the lower value paired with each recorded peak.

**Documented parts of the exposure history** · peaks, counts → peaks, counts, lower values. All other check inputs stay fixed.

**Revised reading** · The archive now supports the stated cyclic exposure comparison. It supplies no independent verdict on remaining life.

Trace `repeated-loads-initial` (incomplete) → `repeated-loads-revised` (complete).

## Held strip

**Does the record support the reported constant-stress creep comparison?**

The test logs contain strain history and the sustained-stress control record. A temperature drift flag appears during the hold. The comparison requires stable temperature and no fixture slip.

| Competing reading | Initially | After the change |
|---|---|---|
| The trace meets the constant-condition comparison. | rejected | selected |
| Temperature drift may contribute to the observed change. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| History | strain, stress control | strain, stress control | pass (unchanged) |
| Ambiguity | temperature drift | temperature drift, fixture slip | fail → pass |

**Why these senses matter**

- History · [creep strain](../../tables/entries/creep-relaxation.md) — The response must be paired with the variable being held.
- Ambiguity · [sustained stress](../../tables/entries/creep-relaxation.md) — The stated hold is intended to isolate time dependence under fixed conditions.
- Context · [time interval](../../tables/entries/temporal-organization.md) — Both control and response must refer to the same interval.

**Initial reading** · The variable pairing is appropriate. The flagged temperature change prevents the proposed comparison.

**Change one input** · The calibration log traces the flag to a display offset. An independent temperature record confirms stability over the hold.

**Known competing explanations or measurement defects** · temperature drift → none found. All other check inputs stay fixed.

**Revised reading** · The record meets the documented comparison conditions and can be evaluated for additional strain over time.

Trace `held-strip-initial` (incomplete) → `held-strip-revised` (complete).

## Sliding pair

**Is the fourfold wear difference comparable at equal exposure?**

Two specimens have recorded wear volumes, equal normal loads and matching sliding distances. The first file lists the same counterface and cooling conditions for both.

| Competing reading | Initially | After the change |
|---|---|---|
| The volume comparison uses matched exposure conditions. | selected | rejected |
| The contact pair may differ between tests. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| History | load, distance | load, distance | pass (unchanged) |
| Ambiguity | none found | changed counterface, deposit mistaken for wear | pass → fail |

**Why these senses matter**

- History · [sliding exposure](../../tables/entries/friction-and-wear.md) — Both exposure quantities must match for a direct volume comparison.
- Ambiguity · [wear volume](../../tables/entries/friction-and-wear.md) — The review excludes differences in contact material and misidentified surface change.
- Context · [material](../../tables/entries/material-object-artifact-tool-manufacturing-process.md) — The material on the opposite side of the contact is part of the comparison.

**Initial reading** · The record supports a difference in wear volume under the matched conditions.

**Change one input** · A later inventory identifies a different counterface alloy in the second test.

**Known competing explanations or measurement defects** · none found → changed counterface. All other check inputs stay fixed.

**Revised reading** · The volumes are still observations. The comparison cannot attribute their difference to the two specimens alone.

Trace `sliding-pair-initial` (complete) → `sliding-pair-revised` (incomplete).

## Thin spot

**Can two maps establish how local thickness changed at the same point?**

The earlier map gives a mean only. The later map gives individual values. Their coordinate origins have not been aligned. The claim concerns a specific marked location.

| Competing reading | Initially | After the change |
|---|---|---|
| The maps establish local change at that point. | rejected | rejected |
| The earlier values and spatial correspondence are both missing. | selected | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| History | later grid | earlier grid, later grid | fail → pass |
| Ambiguity | unmatched positions | unmatched positions, unmeasured point | fail (unchanged) |

**Why these senses matter**

- History · [reference thickness](../../tables/entries/corrosion-distribution.md) — A local baseline needs the earlier values as well as the later readings.
- Ambiguity · [inspection resolution](../../tables/entries/corrosion-distribution.md) — Local changes require common positions at adequate resolution.
- Context · [condition trend](../../tables/entries/maintenance-threshold.md) — A trend must follow the same feature over time.

**Initial reading** · The average cannot stand in for a prior reading at the mark. Alignment is also unresolved.

**Change one input** · The original earlier grid is recovered, but its coordinate origin is still unidentified.

**Documented parts of the exposure history** · later grid → earlier grid, later grid. All other check inputs stay fixed.

**Revised reading** · Both maps now contain local measurements. Register the positions before estimating change at the marked point.

Trace `thin-spot-initial` (incomplete) → `thin-spot-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
