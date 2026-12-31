# Is the indicator measuring the claimed change?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `indicator-and-baseline`

**For whom** · An analyst explaining a movement in a published indicator.

Name the property behind the headline and fix its operational definition. Check the comparison baseline separately from the dimensions the indicator observes. Recompute on a shared basis or narrow the headline to the observed property.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Reference | Reference in the new series | matches | Reference required for comparison | — |
| Dimensions | Dimensions observed | covers every item in | Dimensions of the stated property | — |

**Where to stop** · An indicator can track a useful dimension and still omit others. A common scale or baseline makes the stated comparison interpretable without identifying a cause.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Warmer normal

**Does the smaller July anomaly mean that this July was cooler?**

Last July was 2 degrees above a 20 degree normal. This July is 1 degree above a 22 degree normal. Both are monthly means in degrees Celsius at the same station.

| Competing reading | Initially | After the change |
|---|---|---|
| The smaller anomaly means cooling. | rejected | rejected |
| The baseline changed enough to hide a higher mean. | selected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Reference | 22 C normal | 20 C normal | fail → pass |
| Dimensions | July, station mean | July, station mean | pass (unchanged) |

**Why these senses matter**

- Reference · [climatological normal](../../tables/entries/climate-anomaly.md) — The zero of an anomaly is its normal.
- Dimensions · [seasonal reference](../../tables/entries/climate-anomaly.md) — The season and station measure match.
- Context · [baseline](../../tables/entries/evaluation-measure-scale-criterion.md) — Rebasing changes the zero used for comparison while the observed monthly mean stays fixed.

**Initial reading** · Recover the absolute means. They are 22 and 23 degrees Celsius, so comparing the two printed anomalies reverses the direction.

**Change one input** · Re-express this July relative to the earlier station normal.

**Reference in the new series** · 22 C normal → 20 C normal. All other check inputs stay fixed.

**Revised reading** · On the common baseline the anomalies are plus 2 and plus 3 degrees. The second July was warmer at this station. Two months do not establish a long-term trend.

Trace `warmer-normal-initial` (incomplete) → `warmer-normal-revised` (complete).

## Trees and patches

**Did the disturbance reach more individual trees this season?**

Two maps report affected hectares within the same reserve boundary. The second shows twice the damaged area. Tree density differs sharply across patches.

| Competing reading | Initially | After the change |
|---|---|---|
| Twice as many individual trees were hit. | unresolved | rejected |
| The added area may consist mainly of sparse stands. | retained-option | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Reference | same reserve | same reserve | pass (unchanged) |
| Dimensions | area | tree counts | fail → pass |

**Why these senses matter**

- Reference · [study extent](../../tables/entries/ecological-disturbance.md) — The survey extent is fixed.
- Dimensions · [observation grain](../../tables/entries/ecological-disturbance.md) — The target counts individuals, while the imagery counts area.
- Context · [construct underrepresentation](../../tables/entries/proxy-construct-validity.md) — Area alone omits variation in the density of trees.
- Context · [environmental change](../../tables/entries/geographic-place-environment-weather-climate-earth-system-environmental-change.md) — A change in mapped extent and a change in affected individuals describe different aspects of disturbance.

**Initial reading** · Report an area increase and seek affected-tree counts at comparable resolution.

**Change one input** · A matched trunk survey finds 180 affected trees in the first season and 150 in the second.

**Dimensions observed** · area → area, tree counts. All other check inputs stay fixed.

**Revised reading** · Counts now answer the question directly. Fewer trees were affected even though mapped disturbance expanded.

Trace `trees-and-patches-initial` (incomplete) → `trees-and-patches-revised` (complete).

## Diverse fields

**Did the cooperative expand the range of crops grown together on a field?**

An annual catalog lists six crops instead of four. A note calls the change more diverse. Both lists have the same cooperative-wide scope. Neither includes a field calendar.

| Competing reading | Initially | After the change |
|---|---|---|
| More crop names signal more simultaneous mixtures. | unresolved | rejected |
| Farmers expanded the portfolio by rotating single crops. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Reference | cooperative year | cooperative year | pass (unchanged) |
| Dimensions | **unknown** | field identifiers, concurrent planting counts | unresolved → pass |

**Why these senses matter**

- Reference · [farm crop portfolio](../../tables/entries/crop-diversification.md) — The two lists use a common reporting year and unit of aggregation.
- Dimensions · [intercropping](../../tables/entries/crop-diversification.md) — Observations need both field identity and a measure of temporal overlap, even when the measured overlap is zero.
- Context · [contextual standard](../../tables/entries/ambiguity-vagueness.md) — The local comparison standard is concurrent crops per field. A broad adjective leaves that standard unstated.

**Initial reading** · The catalog supports greater portfolio richness. Ask what diverse means here and request the planting calendar.

**Change one input** · Field calendars show one simultaneous crop per field in both years. Additional crops occur in different seasons.

**Dimensions observed** · **unknown** → field identifiers, concurrent planting counts. All other check inputs stay fixed.

**Revised reading** · The calendar measures overlap and finds no increase. The wider annual list is consistent with rotation.

Trace `diverse-fields-initial` (incomplete) → `diverse-fields-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
