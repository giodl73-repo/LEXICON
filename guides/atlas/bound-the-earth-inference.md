# How much can one field observation tell us?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `bound-the-earth-inference`

**For whom** · A science writer checking whether a measured interval or material property is enough to support a map or a date.

State what the instrument or sample directly constrains. Identify the independent observations and model assumptions required to convert that constraint into the proposed place, event or rate.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Quantity | Quantity accessible from the evidence | matches | Quantity needed as the starting constraint | — |
| Bridge | Independent information available | covers every item in | Information needed to extend the inference | — |

**Where to stop** · A physically consistent result can still depend on an imperfect Earth model. Distinguish the quantity estimated from the historical interpretation attached to it.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Can these station departures be assigned to the same storm hour?](#station-reference)

## Two circles

**Do these arrivals uniquely locate the event in the map exercise?**

Two stations provide P-to-S lags. The exercise assumes a common velocity model and fixed source depth. Two surface intersections remain possible.

| Competing reading | Initially | After the change |
|---|---|---|
| The evidence chooses one map position. | rejected | selected |
| More than one position remains compatible. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Quantity | matched arrival gaps | matched arrival gaps | pass (unchanged) |
| Bridge | model, fixed depth | model, fixed depth, independent separation | fail → pass |

**Why these senses matter**

- Quantity · [arrival difference](../../tables/entries/seismic-arrival-gap.md) — Both intervals must compare arrivals from the same event.
- Bridge · [station geometry](../../tables/entries/seismic-arrival-gap.md) — A further independent constraint must separate the two intersections.
- Context · [position inference](../../tables/entries/map-position-uncertainty.md) — The location inference can have several admissible positions.

**Initial reading** · The two lags leave two candidates.

**Change one input** · A third well-placed station gives a gap consistent with only the northern intersection within the exercise tolerance.

**Independent information available** · model, fixed depth → model, fixed depth, independent separation. All other check inputs stay fixed.

**Revised reading** · The additional observation selects the northern point in this simplified model.

Trace `two-circles-initial` (incomplete) → `two-circles-revised` (complete).

## Old grain

**Does the dated crystal establish the deposition date?**

The age calculation is accepted. The crystal lies within a sedimentary layer. The sample notes about its origin are missing.

| Competing reading | Initially | After the change |
|---|---|---|
| The age directly records deposition here. | unresolved | rejected |
| The crystal predates the layer. | unresolved | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Quantity | closure age | closure age | pass (unchanged) |
| Bridge | **unknown** | clock preserved, formed with deposit | unresolved → fail |

**Why these senses matter**

- Quantity · [decay interval](../../tables/entries/radiometric-clock.md) — The measurement supplies the mineral’s clock age.
- Bridge · [dated event](../../tables/entries/radiometric-clock.md) — A direct age assignment needs both retention of the clock and a link to deposition.
- Context · [depositional sequence](../../tables/entries/geologic-relative-age.md) — Relative sequence places the grain in a layer but does not date when it first formed.

**Initial reading** · The numerical age is available. The event it can date is unresolved.

**Change one input** · Petrography and field notes identify an older transported grain with an intact source-rock clock.

**Independent information available** · **unknown** → clock preserved, reworked older crystal. All other check inputs stay fixed.

**Revised reading** · The crystal predates this deposit. Use its age as a constraint, not the exact layer date.

Trace `old-grain-initial` (incomplete) → `old-grain-revised` (incomplete).

## Layer flow

**Can the field sheet support a Darcy discharge estimate per unit area?**

The sheet reports hydraulic conductivity for the local water, confirms saturation and lists a head change over a known path length. Flow is within the stated Darcy regime.

| Competing reading | Initially | After the change |
|---|---|---|
| The sheet supports the specified estimate. | selected | rejected |
| The starting coefficient is inadequate. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Quantity | hydraulic conductivity | hydraulic conductivity | pass → fail |
| Bridge | saturation, known gradient, Darcy regime | saturation, known gradient, Darcy regime | pass (unchanged) |

**Why these senses matter**

- Quantity · [hydraulic conductivity](../../tables/entries/groundwater-transmission.md) — The calculation needs the conductivity for this fluid and medium.
- Bridge · [head gradient](../../tables/entries/groundwater-transmission.md) — The head change and path length supply the gradient under the stated conditions.
- Context · [specific yield](../../tables/entries/groundwater-storage.md) — Specific yield concerns drainage and storage, a different role from conductivity.

**Initial reading** · Conductivity times gradient gives the required magnitude in this model.

**Change one input** · The original heading shows the coefficient was total porosity and no conductivity was measured.

**Quantity accessible from the evidence** · hydraulic conductivity → total porosity. All other check inputs stay fixed.

**Revised reading** · Porosity alone cannot replace the missing transport coefficient.

Trace `layer-flow-initial` (complete) → `layer-flow-revised` (incomplete).

## Station reference

**Can these station departures be assigned to the same storm hour?**

The reports give hourly temperature departures from a shared seasonal normal. One stamp refers to receipt at headquarters. The other is the time of observation.

| Competing reading | Initially | After the change |
|---|---|---|
| Both departures can be attributed to the same observing hour. | rejected | selected |
| The clocks have yet to be reconciled. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Quantity | absolute departures | absolute departures | pass (unchanged) |
| Bridge | shared normal | shared normal, same event hour | fail → pass |

**Why these senses matter**

- Quantity · [absolute anomaly](../../tables/entries/climate-anomaly.md) — Both records express a difference in the same temperature unit.
- Bridge · [event timestamp](../../tables/entries/timestamp-semantics.md) — The storm comparison must align measurements by event time.
- Context · [phase pick](../../tables/entries/seismic-arrival-gap.md) — Arrival picks belong together only after their event association has been checked.

**Initial reading** · A shared anomaly definition cannot turn receipt into observation time.

**Change one input** · The station log recovers the delayed reading’s observation time and both fall in the same hour.

**Independent information available** · shared normal → shared normal, same event hour. All other check inputs stay fixed.

**Revised reading** · The time and reference now agree for this local comparison.

Trace `station-reference-initial` (incomplete) → `station-reference-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
