# When can a local record speak for a larger area?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `move-from-site-to-region`

**For whom** · An analyst explaining a regional pattern from a network of observations.

Identify the time span and surroundings of each observation. Check whether the network represents the contrast of interest and look for site changes or gaps that would distort the extension. Name the assumptions behind any estimate between stations.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Network | Settings with comparable evidence | covers every item in | Settings the claim spans | — |
| Breaks | Known departures from the comparison | shares nothing with | Departures the analysis cannot absorb | — |

**Where to stop** · These tests identify missing comparisons. They cannot supply values in unobserved terrain or turn a site contrast into an estimate of cause.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Moved screen

**Can the valley record be pooled across the year of the move without adjustment?**

The review requires a valley series and a neighboring comparison. Both are present. The notes identify an unresolved level shift at the move while the neighboring series stays steady.

| Competing reading | Initially | After the change |
|---|---|---|
| The unadjusted record qualifies for pooling. | rejected | selected |
| An unexplained observation break requires investigation. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Network | valley, neighbor | valley, neighbor | pass (unchanged) |
| Breaks | unresolved move shift | unresolved move shift, instrument gap | fail → pass |

**Why these senses matter**

- Network · [neighbor comparison](../../tables/entries/station-homogeneity.md) — The reference series supplies a check on shared variability.
- Breaks · [candidate breakpoint](../../tables/entries/station-homogeneity.md) — The review excludes unresolved shifts at a change of site.
- Context · [climatological normal](../../tables/entries/climate-anomaly.md) — The normal should be calculated on a series suitable for the chosen period.

**Initial reading** · The record contains the required comparisons, but the reported break prevents pooling under this rule.

**Change one input** · A parallel series demonstrates that the apparent step came from a plotting offset. The unchanged raw readings agree across the move within the review criterion.

**Known departures from the comparison** · unresolved move shift → none found. All other check inputs stay fixed.

**Revised reading** · The specific objection is resolved and the raw series qualifies under this check. Keep the paired record with the review.

Trace `moved-screen-initial` (incomplete) → `moved-screen-revised` (complete).

## Roof and field

**Can the town compare noon air temperatures across its paved center and meadow?**

The initial file lists simultaneous readings in the center and meadow at matched screen heights. The comparison is specifically about air temperature.

| Competing reading | Initially | After the change |
|---|---|---|
| The site pair supports the stated air comparison. | selected | rejected |
| One instrument may have measured a surface. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Network | center, meadow | center, meadow | pass (unchanged) |
| Breaks | none found | mixed media, unequal times | pass → fail |

**Why these senses matter**

- Network · [rural reference site](../../tables/entries/urban-heat-island.md) — Both settings identified by the question are in the file.
- Breaks · [canopy air contrast](../../tables/entries/urban-heat-island.md) — The air comparison requires a common medium and time.
- Context · [temperature](../../tables/entries/thermal-quantity.md) — An equal temperature unit alone cannot identify the object measured.

**Initial reading** · The initial metadata support a paired air comparison for the two locations.

**Change one input** · The meadow sensor proves to be an infrared surface thermometer. Its height was entered in the air-sensor field.

**Known departures from the comparison** · none found → mixed media. All other check inputs stay fixed.

**Revised reading** · The two media differ. Recover a simultaneous air measurement at the meadow before calculating an air contrast.

Trace `roof-and-field-initial` (complete) → `roof-and-field-revised` (incomplete).

## Ridge map

**Has the interpolation been tested in both the valley and the ridge terrain?**

The first validation file contains withheld valley stations only. The field includes a steep escarpment that the current model ignores. Review requires tests in both settings and an account of intervening barriers.

| Competing reading | Initially | After the change |
|---|---|---|
| The entire mapped area has adequate validation. | rejected | rejected |
| The terrain contrast remains untested. | selected | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Network | valley | valley, ridge | fail → pass |
| Breaks | unmodeled barrier | unmodeled barrier, one-sided network | fail (unchanged) |

**Why these senses matter**

- Network · [spatial validation](../../tables/entries/spatial-interpolation.md) — Validation needs independent information in each named setting.
- Breaks · [spatial covariance model](../../tables/entries/spatial-interpolation.md) — A sharp change in terrain can undermine the assumed continuity.
- Context · [model](../../tables/entries/model-representation-simulation.md) — A surface is a prediction under a specific representation of spatial variation.

**Initial reading** · Two issues remain. The validation omits ridge sites and the model crosses an escarpment without an explicit treatment.

**Change one input** · An operator recovers a withheld ridge record and includes its prediction error in the assessment.

**Settings with comparable evidence** · valley → valley, ridge. All other check inputs stay fixed.

**Revised reading** · The validation now covers both terrain classes. The ignored escarpment remains a separate modeling concern.

Trace `ridge-map-initial` (incomplete) → `ridge-map-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
