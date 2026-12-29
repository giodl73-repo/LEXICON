# Did the landscape change, or did the mapmaking rule change?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `compare-earth-images`

**For whom** · Someone interpreting a sequence of maps or remote-sensing images.

Choose the property to compare, recover its definition in each product and list the processing steps that must agree. Trace one apparent change through the metadata before extending it to the whole scene.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Property | Property shown in the second product | matches | Property selected in the first | — |
| Controls | Comparability checks established | covers every item in | Checks needed for the comparison | — |

**Where to stop** · Compatible products support a comparison at their documented scale. Attribution of a change to weather, people or an instrument needs additional evidence.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Two ice products

**Can the chart show a loss of 90 square kilometers between these reports?**

The first map shows extent of 200 square kilometers and the second shows ice area of 110. They use the same grid, shoreline mask and nominal threshold.

| Competing reading | Initially | After the change |
|---|---|---|
| The 90-unit gap is a measured loss of extent. | rejected | selected |
| The difference might come entirely from the two cell rules. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Property | ice area | ice extent | fail → pass |
| Controls | grid, mask, threshold | grid, mask, threshold | pass (unchanged) |

**Why these senses matter**

- Property · [sea ice area](../../tables/entries/sea-ice-coverage.md) — A concentration-weighted area differs from the full area of included cells.
- Controls · [ice inclusion threshold](../../tables/entries/sea-ice-coverage.md) — The mask and threshold are already aligned.
- Context · [area](../../tables/entries/geometric-measure.md) — The measures share a dimension, which makes a misleading subtraction possible.

**Initial reading** · Do not interpret the gap as a trend. Recover extent for the second report.

**Change one input** · The second product also reports extent of 200 square kilometers for the same region.

**Property shown in the second product** · ice area → ice extent. All other check inputs stay fixed.

**Revised reading** · Matched extent is constant at 200. A separate paired area comparison would be needed to assess an area trend.

Trace `two-ice-products-initial` (incomplete) → `two-ice-products-revised` (complete).

## Clear pixel

**Is the orchard pixel suitable for the planned surface comparison?**

Both dates use the same surface reflectance product and band. The published checklist requires correct scaling, coregistration and valid cloud masks. The initial quality report records all three.

| Competing reading | Initially | After the change |
|---|---|---|
| The pair can enter the surface comparison. | selected | rejected |
| An unrecognized cloud shadow may contaminate the later value. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Property | surface reflectance | surface reflectance | pass (unchanged) |
| Controls | scale, alignment, clear mask | scale, alignment, clear mask | pass → fail |

**Why these senses matter**

- Property · [surface reflectance estimate](../../tables/entries/surface-reflectance.md) — Both products estimate the same physical quantity.
- Controls · [quality mask](../../tables/entries/surface-reflectance.md) — The selection rules require clear observations at both dates.
- Context · [operational indicator](../../tables/entries/proxy-construct-validity.md) — A usable reflected signal would still be only an indicator of orchard condition.

**Initial reading** · The initial file permits the comparison. Keep the two quality masks beside the values.

**Change one input** · A corrected mask flags the second observation as cloud shadow.

**Comparability checks established** · scale, alignment, clear mask → scale, alignment. All other check inputs stay fixed.

**Revised reading** · Exclude this pair under the checklist. A low value in shadow cannot carry the proposed surface interpretation.

Trace `clear-pixel-initial` (complete) → `clear-pixel-revised` (incomplete).

## Grass patches

**Can the planners identify which grass patches persisted from the two inventories?**

Both files classify grass using the same rule and cover the same boundary. The office has totals but the location overlay is missing.

| Competing reading | Initially | After the change |
|---|---|---|
| The records already identify stable patches. | rejected | selected |
| Losses and gains might offset in the two totals. | selected | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Property | grass cover | grass cover | pass (unchanged) |
| Controls | class rule, boundary | class rule, boundary, cell alignment | fail → pass |

**Why these senses matter**

- Property · [persistent cover](../../tables/entries/land-cover-transition-matrix.md) — The target is physical cover at the same locations.
- Controls · [outgoing transition](../../tables/entries/land-cover-transition-matrix.md) — Transition counts depend on spatial correspondence as well as comparable totals.
- Context · [land cover transition](../../tables/entries/landscape-change.md) — The change in each location connects its two classifications.

**Initial reading** · The totals cannot show persistence. Obtain an aligned overlay and inspect both margins.

**Change one input** · The office recovers a registered overlay. It shows 20 hectares leaving grass and a different 20 entering it.

**Comparability checks established** · class rule, boundary → class rule, boundary, cell alignment. All other check inputs stay fixed.

**Revised reading** · The overlay identifies stable cells and demonstrates compensating turnover. Verify borderline classifications before attributing causes.

Trace `grass-patches-initial` (incomplete) → `grass-patches-revised` (complete).

## Red canopy

**Do the red patches in both images encode near-infrared response on the same scale?**

The captions identify near-infrared in red on both dates. The band list is present, but the display stretch used for the second date is unknown.

| Competing reading | Initially | After the change |
|---|---|---|
| Equal reds indicate a common encoded response. | unresolved | rejected |
| The displays may assign different data to red. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Property | near infrared | near infrared | pass → fail |
| Controls | band list | band list, shared stretch | fail (unchanged) |

**Why these senses matter**

- Property · [channel assignment](../../tables/entries/false-color-composite.md) — The proposed reading depends on the band in the red channel.
- Controls · [display stretch](../../tables/entries/false-color-composite.md) — Different stretches can give the same red to different input values.
- Context · [picture plane](../../tables/entries/visual-viewpoint.md) — The visible arrangement is a constructed picture of the scene.

**Initial reading** · Recover the stretch before comparing intensities. The caption alone is insufficient.

**Change one input** · The image archive corrects the second caption. Its red channel used the visible red band.

**Property shown in the second product** · near infrared → visible red. All other check inputs stay fixed.

**Revised reading** · The input bands differ and the stretch is still uncertain. Request the underlying data for a matched rendering.

Trace `red-canopy-initial` (incomplete) → `red-canopy-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
