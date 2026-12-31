# Can this count represent the field or the pass through it?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `walk-the-field-comparison`

**For whom** · A grower checking the scale and timing of a measurement before changing a field plan.

Draw the area the decision concerns. Mark the comparison locations and stages, then check whether the samples share a compatible area, depth or time reference. Preserve separately the events that happened before the observed operation.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Coverage | Field evidence supplied | covers every item in | Sampling conditions needed | — |
| Basis | Reference actually used | matches | Reference required for the calculation | — |

**Where to stop** · A representative estimate still has sampling uncertainty. Local crop, season and equipment conditions govern whether a comparison transfers.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Can the mill compare the two plots’ grain output directly?](#grain-weights)

## Row sample

**Can we compare the two stand estimates per square meter?**

Both field crews sample several locations at the same crop stage. One reports living plants per row meter and the other per square meter. Their row spacings differ.

| Competing reading | Initially | After the change |
|---|---|---|
| The reports already have a common area basis. | rejected | selected |
| The first report still needs an area conversion. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Coverage | multiple locations, same stage | multiple locations, same stage | pass (unchanged) |
| Basis | mixed units | plants per square meter | fail → pass |

**Why these senses matter**

- Coverage · [row sample area](../../tables/entries/crop-stand-density.md) — Spatial coverage and stage make a comparison of established plants interpretable.
- Basis · [living stand](../../tables/entries/crop-stand-density.md) — A row length corresponds to a different area when spacing changes.
- Context · [physical crop area](../../tables/entries/cropping-intensity.md) — The physical area is the land occupied, independent of how often the field is used.

**Initial reading** · The two numerical values are not yet comparable.

**Change one input** · The crew divides each row count by measured row length times spacing before combining the estimates.

**Reference actually used** · mixed units → plants per square meter. All other check inputs stay fixed.

**Revised reading** · Both reports now express living plants per square meter at the same stage.

Trace `row-sample-initial` (incomplete) → `row-sample-revised` (complete).

## Two soil zones

**Does this sample support a separate decision for the west field?**

A crew collects comparable increments throughout the west field at the agreed depth. The bag label is unreadable. A nearby yard was sampled on the same day.

| Competing reading | Initially | After the change |
|---|---|---|
| This bag represents the west field alone. | unresolved | rejected |
| The bag combines different management zones. | unresolved | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Coverage | multiple west sites, common depth | multiple west sites, common depth | pass (unchanged) |
| Basis | **unknown** | west only | unresolved → fail |

**Why these senses matter**

- Coverage · [core pattern](../../tables/entries/composite-soil-sample.md) — The west field needs coverage by comparable increments.
- Basis · [soil management zone](../../tables/entries/composite-soil-sample.md) — The bag’s provenance must exclude the separately managed yard.
- Context · [sampling frame](../../tables/entries/sampling-generalization.md) — A list of intended sampling sites cannot establish what ended up in a particular container.

**Initial reading** · The site plan is suitable. The identity of the mixed sample remains open.

**Change one input** · The mixing sheet confirms that the yard increments entered the same bag.

**Reference actually used** · **unknown** → west and yard. All other check inputs stay fixed.

**Revised reading** · The result cannot support a west-only estimate without another sample.

Trace `two-soil-zones-initial` (incomplete) → `two-soil-zones-revised` (incomplete).

## Kernel baseline

**Can the crew subtract the raw kernel counts directly?**

The preharvest sample contains three kernels in one square meter. The postharvest sample contains eleven kernels in two square meters under otherwise comparable conditions.

| Competing reading | Initially | After the change |
|---|---|---|
| The difference of raw counts is a loss per square meter. | rejected | selected |
| The areas need normalization before subtraction. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Coverage | before sample, after sample | before sample, after sample | pass (unchanged) |
| Basis | unequal areas | one square meter each | fail → pass |

**Why these senses matter**

- Coverage · [preharvest ground loss](../../tables/entries/harvest-pass-loss.md) — Both stages are observed, making a baseline correction possible.
- Basis · [harvest sample area](../../tables/entries/harvest-pass-loss.md) — The subtraction must use a common area basis.
- Context · [harvested area](../../tables/entries/marketable-yield.md) — Harvested area supplies the spatial unit for interpreting how much output was lost.

**Initial reading** · Subtracting three from eleven mixes areas. The normalized difference is 2.5 per square meter.

**Change one input** · A corrected area sheet shows both counts came from one-square-meter frames.

**Reference actually used** · unequal areas → one square meter each. All other check inputs stay fixed.

**Revised reading** · With the corrected areas the raw difference of eight is also the difference per square meter.

Trace `kernel-baseline-initial` (incomplete) → `kernel-baseline-revised` (complete).

## Grain weights

**Can the mill compare the two plots’ grain output directly?**

The weigh tickets record two plots of different sizes. Both masses have been converted to the same moisture reference. The report compares total kilograms as if they were yields.

| Competing reading | Initially | After the change |
|---|---|---|
| The columns support a direct yield comparison. | rejected | selected |
| The totals still need a land-area denominator. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Coverage | common moisture, verified masses | common moisture, verified masses | pass (unchanged) |
| Basis | total kilograms | kilograms per hectare | fail → pass |

**Why these senses matter**

- Coverage · [standard moisture mass](../../tables/entries/grain-moisture-basis.md) — Both loads must be expressed on the same standard moisture basis.
- Basis · [harvested area](../../tables/entries/marketable-yield.md) — Different plot areas require an output rate for comparison.
- Context · [harvest sample area](../../tables/entries/harvest-pass-loss.md) — A common sampled area prevents an apparent loss or gain caused only by the footprint.

**Initial reading** · The masses are comparable as totals, while yield per hectare remains missing.

**Change one input** · The mill divides each corrected mass by the verified hectares of its plot.

**Reference actually used** · total kilograms → kilograms per hectare. All other check inputs stay fixed.

**Revised reading** · The resulting rates support the requested area-based comparison.

Trace `grain-weights-initial` (incomplete) → `grain-weights-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
