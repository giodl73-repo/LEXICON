# Can this observation support the water quantity in the report?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `account-for-water`

**For whom** · A reader checking a conversion from a field measurement to an amount of water.

Name the spatial or temporal boundary of the proposed amount. Inventory the observed quantities and conversion assumptions. Reconstruct the calculation for that boundary before interpreting a change in supply.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Boundary | Extent of the measurements | matches | Extent in the claim | — |
| Ingredients | Observed inputs and documented assumptions | covers every item in | Information needed for the calculation | — |

**Where to stop** · An internally consistent estimate can still miss transfers across the boundary. A station or snow course needs evidence of representativeness before it can stand for a region.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Long recession

**Can the bulletin give total passage for the six-hour event?**

The event report spans noon to 18:00. The export contains half-hour mean flows through 16:00 with all durations stated. A recession persisted for the final two hours.

| Competing reading | Initially | After the change |
|---|---|---|
| The export supplies the six-hour volume. | rejected | selected |
| The falling limb extends beyond the present export. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Boundary | noon to 16 | noon to 18 | fail → pass |
| Ingredients | mean flows, durations | mean flows, durations | pass (unchanged) |

**Why these senses matter**

- Boundary · [hydrograph recession](../../tables/entries/storm-hydrograph.md) — The declining part of the response still carries water.
- Ingredients · [event flow volume](../../tables/entries/storm-hydrograph.md) — Each covered interval has the information needed for a volume.
- Context · [flow](../../tables/entries/stock-flow-balance.md) — The discharge series supplies a rate that must be accumulated over time.

**Initial reading** · Compute the partial volume only. A low rate in the missing hours would still affect the total.

**Change one input** · The gauge office appends the four remaining half-hour means with the same duration convention.

**Extent of the measurements** · noon to 16 → noon to 18. All other check inputs stay fixed.

**Revised reading** · Sum the twelve interval volumes. The result measures total passage. An event-only excess also needs a baseflow estimate.

Trace `long-recession-initial` (incomplete) → `long-recession-revised` (complete).

## Meadow well

**Can the survey estimate the change in drainable water under the monitored meadow?**

The meadow report uses a representative level change over a mapped area and a stated specific yield. An old well card describes the monitored unit as unconfined.

| Competing reading | Initially | After the change |
|---|---|---|
| The simple unconfined estimate has the requested inputs. | selected | rejected |
| The well may measure pressure in a deeper confined unit. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Boundary | meadow | meadow | pass (unchanged) |
| Ingredients | area, level change, specific yield, unconfined unit | area, level change, specific yield, unconfined unit | pass → fail |

**Why these senses matter**

- Boundary · [aquifer footprint](../../tables/entries/groundwater-storage.md) — The mapped area and review question share a boundary.
- Ingredients · [well completion interval](../../tables/entries/groundwater-storage.md) — The interpretation depends on what the well screen intersects.
- Context · [stock](../../tables/entries/stock-flow-balance.md) — The desired result is stored water volume rather than the height of a column in one well.

**Initial reading** · The recorded conditions support the simple estimate. Confirm the completion record because the interpretation depends on it.

**Change one input** · The signed completion log places the screen entirely below a confining layer.

**Observed inputs and documented assumptions** · area, level change, specific yield, unconfined unit → area, level change, specific yield, confined unit. All other check inputs stay fixed.

**Revised reading** · The observed level now represents a different hydraulic setting. Obtain an appropriate storage model or an observation of the meadow water table.

Trace `meadow-well-initial` (complete) → `meadow-well-revised` (incomplete).

## Two drifts

**Does the deeper drift contain more water per square meter?**

At one patch a drift is 60 centimeters deep, at another it is 40. The shallow drift has a relative density of 0.30. The deeper drift has no density reading yet.

| Competing reading | Initially | After the change |
|---|---|---|
| The deeper drift holds more water. | unresolved | rejected |
| The shallower snow may be dense enough to reverse the ranking. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Boundary | two patches | two patches | pass (unchanged) |
| Ingredients | both depths, shallow density | both depths, shallow density, deep density | fail → pass |

**Why these senses matter**

- Boundary · [snow course average](../../tables/entries/snow-water-equivalent.md) — The comparison concerns the two measured patches only.
- Ingredients · [bulk snow density](../../tables/entries/snow-water-equivalent.md) — The unknown mass per volume prevents a water comparison.
- Context · [measurement unit](../../tables/entries/quantity-value-unit-conversion.md) — Both depths use centimeters and the density ratios are dimensionless.

**Initial reading** · Wait for the deeper column's density. The shallow column has 12 centimeters of water equivalent.

**Change one input** · The deeper column has a measured relative density of 0.15.

**Observed inputs and documented assumptions** · both depths, shallow density → both depths, shallow density, deep density. All other check inputs stay fixed.

**Revised reading** · The deeper drift has 9 centimeters of water equivalent against 12 for the shallow drift. The ranking by depth reverses.

Trace `two-drifts-initial` (incomplete) → `two-drifts-revised` (complete).

## Junction gauge

**Can the published area be used for runoff depth below the junction?**

A map shows the upper tributary above its junction. The volume is measured below both tributaries. The GIS export lost the area field and the units.

| Competing reading | Initially | After the change |
|---|---|---|
| The map can already support the downstream depth. | rejected | rejected |
| The drainage boundary is upstream of the required outlet. | selected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Boundary | upper tributary | below both tributaries | fail (unchanged) |
| Ingredients | event volume | event volume, area, area unit | fail → pass |

**Why these senses matter**

- Boundary · [pour point](../../tables/entries/drainage-area.md) — The position relative to the junction changes which land contributes.
- Ingredients · [runoff depth equivalent](../../tables/entries/drainage-area.md) — A volume needs a compatible area to yield depth.
- Context · [regional delineation](../../tables/entries/regionalization.md) — The requested region follows the gauge outlet.

**Initial reading** · The outlet and missing area each block the calculation.

**Change one input** · The archived attribute table supplies the upper tributary area in square kilometers.

**Observed inputs and documented assumptions** · event volume → event volume, area, area unit. All other check inputs stay fixed.

**Revised reading** · The numerical inputs now exist for an area, but it is still the wrong one. Delineate the downstream catchment before dividing.

Trace `junction-gauge-initial` (incomplete) → `junction-gauge-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
