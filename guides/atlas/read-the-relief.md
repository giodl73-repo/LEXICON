# Which part of a terrain image records height?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `read-the-relief`

**For whom** · A field class comparing two representations of a hillside.

Name the encoded quantity. Reconstruct how it was derived from the terrain and check the legend or parameters needed to interpret it. Put both examples on the same basis before drawing a comparison.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Quantity | Quantity represented | matches | Quantity needed for the claim | — |
| Details | Settings or observations known | covers every item in | Settings needed for this reading | — |

**Where to stop** · The reading applies to these models and their resolution. A surface image cannot establish current ground conditions.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Does the survey use the right multiplier to convert square paces into square meters?](#square-paces)

## Ridge five

**Is the upper line twenty meters above the lower one?**

Five apparent contours rise in order along a slope. A legend gives 5 m per interval. The field sheet initially counts four ordinary intervals.

| Competing reading | Initially | After the change |
|---|---|---|
| The sheet supports a twenty-meter rise. | selected | rejected |
| The count includes an extra interval. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Quantity | vertical step | vertical step | pass (unchanged) |
| Details | four intervals, step of five | four intervals, step of five | pass → fail |

**Why these senses matter**

- Quantity · [vertical step](../../tables/entries/contour-interval.md) — The legend states a height increment.
- Details · [contour count](../../tables/entries/contour-interval.md) — The initial count treats every line as an ordinary level.
- Context · [height reference surface](../../tables/entries/vertical-datum.md) — Both heights use the same reference surface.

**Initial reading** · Four intervals at five meters give twenty meters.

**Change one input** · An inspection identifies one line halfway between two ordinary levels as supplementary. The five lines include four ordinary levels and only three full intervals.

**Settings or observations known** · four intervals, step of five → three intervals, step of five. All other check inputs stay fixed.

**Revised reading** · The step is still five meters. The corrected rise is fifteen meters.

Trace `ridge-five-initial` (complete) → `ridge-five-revised` (incomplete).

## Two suns

**Can the opposite shading be attributed to a change of modeled light direction?**

The model uses the same terrain and light altitude for both outputs. The report gives opposite azimuths and calls the pixel layer an elevation grid.

| Competing reading | Initially | After the change |
|---|---|---|
| The layer documents an illumination comparison. | rejected | selected |
| The file description identifies another variable. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Quantity | elevation | illumination | fail → pass |
| Details | east light, west light | east light, west light | pass (unchanged) |

**Why these senses matter**

- Quantity · [shading value](../../tables/entries/hillshade.md) — Direction changes shading values without changing height.
- Details · [illumination azimuth](../../tables/entries/hillshade.md) — The two settings establish a change of azimuth.
- Context · [source grid support](../../tables/entries/raster-resampling.md) — The input raster must cover the same hillside for this comparison.

**Initial reading** · The azimuths differ. The report points to heights, which would not show simulated shading.

**Change one input** · A layer key identifies the displayed values as modeled illumination and confirms the common grid.

**Quantity represented** · elevation → illumination. All other check inputs stay fixed.

**Revised reading** · Changing direction can now account for the contrast in the two modeled views.

Trace `two-suns-initial` (incomplete) → `two-suns-revised` (complete).

## Half rise

**Does a five-meter rise establish a twenty-five percent grade here?**

A class measures five meters of rise. A second reading says twenty meters but the distance is measured along the incline. The exercise requires horizontal run.

| Competing reading | Initially | After the change |
|---|---|---|
| The calculation has the required inputs. | rejected | selected |
| The twenty meters follow the sloping surface. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Quantity | surface distance | horizontal run | fail → pass |
| Details | five rise, twenty distance | five rise, twenty distance | pass (unchanged) |

**Why these senses matter**

- Quantity · [horizontal run](../../tables/entries/terrain-gradient.md) — Grade divides by plan distance.
- Details · [slope rise](../../tables/entries/terrain-gradient.md) — The magnitudes are available in meters.
- Context · [ratio](../../tables/entries/comparative-quantity.md) — A ratio needs a specified denominator quantity.

**Initial reading** · The arithmetic would give one quarter, but the denominator follows the slope.

**Change one input** · A corrected surveying note identifies the twenty meters as horizontal projection.

**Quantity represented** · surface distance → horizontal run. All other check inputs stay fixed.

**Revised reading** · Five divided by twenty now supports twenty-five percent.

Trace `half-rise-initial` (incomplete) → `half-rise-revised` (complete).

## Square paces

**Does the survey use the right multiplier to convert square paces into square meters?**

The scale gives two meters per pace. A surveyor treats one square pace as two square meters. The square has both sides measured in paces.

| Competing reading | Initially | After the change |
|---|---|---|
| The multiplier converts the area correctly. | rejected | selected |
| The calculation uses only a length factor. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Quantity | linear factor | area factor | fail → pass |
| Details | two sides, square grid | two sides, square grid | pass (unchanged) |

**Why these senses matter**

- Quantity · [unit conversion](../../tables/entries/quantity-value-unit-conversion.md) — A change of length unit enters once for each dimension.
- Details · [area](../../tables/entries/geometric-measure.md) — The area depends on the two perpendicular dimensions.
- Context · [grade percent](../../tables/entries/terrain-gradient.md) — A ratio changes meaning when a distance is replaced by a different quantity.

**Initial reading** · Two converts one side. Both sides contribute to area.

**Change one input** · The surveyor uses four square meters per square pace, multiplying the two length factors.

**Quantity represented** · linear factor → area factor. All other check inputs stay fixed.

**Revised reading** · A square of three paces per side now covers nine square paces or thirty-six square meters.

Trace `square-paces-initial` (incomplete) → `square-paces-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
