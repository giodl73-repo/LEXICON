# Which property can the map preserve for this comparison?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `choose-a-projection`

**For whom** · A geography teacher choosing between maps of the same places.

Name the quantity the comparison requires. Identify the spatial reference or convention used and check that its conditions hold across the area of interest. Keep local properties distinct from global ones.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Quantity | Quantity supported by the source | matches | Quantity being compared | — |
| Conditions | Conditions established | covers every item in | Conditions needed | — |

**Where to stop** · A map can preserve one relationship at the expense of another. These tests explain map reading under named assumptions and give no navigation instructions.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Can two position readings establish a return to the starting point?](#track-loop)
- [Can the town compare the two air temperatures as simultaneous weather observations?](#shade-panel)

## Larger island

**Can the atlas compare the islands by counting shaded squares?**

Both panels use an equal-area projection with the correct boundaries. One inset was enlarged independently. The atlas compares raw counts on the printed grid.

| Competing reading | Initially | After the change |
|---|---|---|
| The grid counts are directly comparable. | rejected | selected |
| Independent resizing changes the area ratio. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Quantity | area ratio | area ratio | pass (unchanged) |
| Conditions | outlines | outlines, common scale | fail → pass |

**Why these senses matter**

- Quantity · [area invariant](../../tables/entries/equal-area-projection.md) — The map is designed to preserve relative area.
- Conditions · [map scale match](../../tables/entries/equal-area-projection.md) — A separate enlargement changes the number of squares covering one island.
- Context · [area](../../tables/entries/geometric-measure.md) — The measured area depends on which surface carries the grid.

**Initial reading** · The projection is appropriate. The final panels lack a common scale.

**Change one input** · A new layout uses the same reproduction factor and grid for both panels.

**Conditions established** · outlines → outlines, common scale. All other check inputs stay fixed.

**Revised reading** · The square counts can now compare the represented areas at the precision of the grid.

Trace `larger-island-initial` (incomplete) → `larger-island-revised` (complete).

## Square junction

**Can the map support a right angle at this junction?**

The legend specifies a conformal projection. The crossing is at a regular point. The two mapped directions are local tangents and the sheet has uniform resizing.

| Competing reading | Initially | After the change |
|---|---|---|
| The mapped angle can be compared directly. | selected | rejected |
| A layout change distorts the directions. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Quantity | local angle | local angle | pass (unchanged) |
| Conditions | regular point, uniform resize | regular point, uniform resize | pass → fail |

**Why these senses matter**

- Quantity · [angle invariant](../../tables/entries/conformal-projection.md) — The question concerns one meeting point.
- Conditions · [regular point](../../tables/entries/conformal-projection.md) — Stretching only one axis can alter an oblique crossing.
- Context · [angle](../../tables/entries/geometric-reference-structure.md) — An angle requires two directions sharing an origin.

**Initial reading** · The local comparison holds under the stated transformation.

**Change one input** · A layout check reveals that the oblique junction was stretched horizontally after projection.

**Conditions established** · regular point, uniform resize → regular point. All other check inputs stay fixed.

**Revised reading** · The projection property still holds in the source. Recheck the angle before relying on the stretched copy.

Trace `square-junction-initial` (complete) → `square-junction-revised` (incomplete).

## Polar curve

**Does the straight line satisfy a brief for the shortest route between the ports?**

Two ports on the same northern parallel have longitudes 60 degrees apart. A straight line on a normal Mercator map joins them at constant bearing. The inset specifies a sphere and the same endpoints for both route tests.

| Competing reading | Initially | After the change |
|---|---|---|
| This line has the property requested by the route brief. | rejected | selected |
| The line demonstrates constant bearing alone. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Quantity | constant bearing | minimum length | fail → pass |
| Conditions | sphere, endpoints | sphere, endpoints | pass (unchanged) |

**Why these senses matter**

- Quantity · [path objective](../../tables/entries/rhumb-line.md) — The claim asks for a distance minimum.
- Conditions · [surface model](../../tables/entries/rhumb-line.md) — Both candidate paths must use the same surface and points.
- Context · [distance traveled](../../tables/entries/motion-measure.md) — Distance traveled follows a path and can exceed another path between the same endpoints.

**Initial reading** · The straight line shows constant bearing. It supplies no shortest-path result here.

**Change one input** · A recalculated layer shows the shorter great-circle arc between those ports.

**Quantity supported by the source** · constant bearing → minimum length. All other check inputs stay fixed.

**Revised reading** · The new arc gives the shortest route on this sphere. The original east-west line followed a parallel other than the equator.

Trace `polar-curve-initial` (incomplete) → `polar-curve-revised` (complete).

## Track loop

**Can two position readings establish a return to the starting point?**

The runner's start and finish have identical displayed coordinates. The finish grid has a different origin. Both positions are time stamped and both axes use meters.

| Competing reading | Initially | After the change |
|---|---|---|
| The records support zero displacement as displayed. | rejected | selected |
| The origins differ. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Quantity | different origins | common frame | fail → pass |
| Conditions | start, finish, meters | start, finish, meters | pass (unchanged) |

**Why these senses matter**

- Quantity · [reference frame](../../tables/entries/geometric-reference-structure.md) — Identical numbers refer to different positions when the origin moves.
- Conditions · [displacement](../../tables/entries/motion-measure.md) — Displacement uses the two endpoint positions in compatible units.
- Context · [map scale match](../../tables/entries/equal-area-projection.md) — A common reproduction scale also needs a consistent reference for the quantity being compared.

**Initial reading** · The endpoint values agree numerically but the coordinate bases differ.

**Change one input** · A correction establishes that both readings already used the same origin and axes.

**Quantity supported by the source** · different origins → common frame. All other check inputs stay fixed.

**Revised reading** · The measurements support zero displacement at their resolution. The runner could have traveled a long distance.

Trace `track-loop-initial` (incomplete) → `track-loop-revised` (complete).

## Shade panel

**Can the town compare the two air temperatures as simultaneous weather observations?**

A report shows the same weather variable for two plazas. The time labels match. One sensor's unit and the observation height are undocumented.

| Competing reading | Initially | After the change |
|---|---|---|
| The record supports a direct comparison. | rejected | selected |
| The observations still lack a common basis. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Quantity | air temperature | air temperature | pass (unchanged) |
| Conditions | same time | same time, common units, matched height | fail → pass |

**Why these senses matter**

- Quantity · [weather](../../tables/entries/geographic-place-environment-weather-climate-earth-system-environmental-change.md) — A surface temperature would describe a different weather observation.
- Conditions · [temperature](../../tables/entries/thermal-quantity.md) — The two temperature readings need compatible units and exposure conventions.
- Context · [finite extent](../../tables/entries/conformal-projection.md) — A property measured at one point does not automatically describe a larger region.

**Initial reading** · Time is matched. The temperature convention and height are open.

**Change one input** · A mounting record confirms identical heights and both instruments report degrees Celsius.

**Conditions established** · same time → same time, common units, matched height. All other check inputs stay fixed.

**Revised reading** · The records now support the specified point comparison. They leave neighborhood averages open.

Trace `shade-panel-initial` (incomplete) → `shade-panel-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
