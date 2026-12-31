# What did the energy meter actually count?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `read-an-electricity-ledger`

**For whom** · A reader comparing reported electricity production, storage and demand.

Draw the accounting boundary and identify the energy stream on each side. Inspect the time base, initial and final states and subtractions already made. Keep a change in demand separate from a change in supply.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Boundary | Quantity used in the calculation | matches | Quantity named by the report | — |
| Double count | Known distortions in the account | shares nothing with | Distortions excluded by the definition | — |

**Where to stop** · A reconciled meter account can support the stated calculation. It does not guarantee future output or identify the cost of a different operating schedule.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Station bill

**Does the worksheet report net station generation once?**

The net meter already excludes plant auxiliaries. The worksheet starts with that meter and then subtracts the auxiliary total again. No line losses are included.

| Competing reading | Initially | After the change |
|---|---|---|
| The worksheet implements the station definition. | rejected | selected |
| The same plant consumption has been deducted twice. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Boundary | net station | net station | pass (unchanged) |
| Double count | repeated station use | repeated station use, line deduction | fail → pass |

**Why these senses matter**

- Boundary · [meter boundary](../../tables/entries/gross-net-generation.md) — The starting meter already sits at the net boundary.
- Double count · [station service](../../tables/entries/gross-net-generation.md) — Each deduction must occur at most once and at the right boundary.
- Context · [conversion loss](../../tables/entries/energy-service.md) — Internal consumption and a later delivery loss play different roles in the account.

**Initial reading** · Reverse the second subtraction to recover the actual net station reading.

**Change one input** · The accountant removes the extra deduction and retains the original net meter total.

**Known distortions in the account** · repeated station use → none found. All other check inputs stay fixed.

**Revised reading** · The worksheet now reports net generation at the station without a second charge for auxiliaries.

Trace `station-bill-initial` (incomplete) → `station-bill-revised` (complete).

## Weekend output

**Is this a calendar-week capacity factor?**

A report uses actual generation and constant net capacity for the week. Its denominator includes only hours in which the machine ran. The calendar includes a scheduled weekend stop.

| Competing reading | Initially | After the change |
|---|---|---|
| The report gives a full-week capacity factor. | rejected | selected |
| The denominator omits idle hours. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Boundary | operating hours | calendar hours | fail → pass |
| Double count | none found | capacity change, mixed rating | pass (unchanged) |

**Why these senses matter**

- Boundary · [capacity hours](../../tables/entries/generation-capacity-factor.md) — The reference energy must span the whole requested period.
- Double count · [capacity reference](../../tables/entries/generation-capacity-factor.md) — One net rating applies across this example.
- Context · [utilization](../../tables/entries/operational-resource-capacity-demand.md) — Utilization is meaningful only relative to its stated opportunity for output.

**Initial reading** · The report describes production relative to running hours only.

**Change one input** · The reference is recalculated using all 168 hours of the same week.

**Quantity used in the calculation** · operating hours → calendar hours. All other check inputs stay fixed.

**Revised reading** · With the original generation total, the revised reference supports a calendar-week capacity factor.

Trace `weekend-output-initial` (incomplete) → `weekend-output-revised` (complete).

## Overnight cycle

**Does 90 out of 100 establish a 90 percent round trip for the night?**

The charging and delivery meters cover the same equipment. Their readings are 100 and 90 kilowatt-hours. Initial and final stored energy are listed as equal.

| Competing reading | Initially | After the change |
|---|---|---|
| The pair supports a 90 percent round-trip result. | selected | rejected |
| A draw on opening inventory could inflate the apparent return. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Boundary | full system | full system | pass (unchanged) |
| Double count | none found | inventory draw, inventory buildup | pass → fail |

**Why these senses matter**

- Boundary · [storage auxiliary use](../../tables/entries/storage-round-trip-efficiency.md) — The two meters use a common system boundary including auxiliaries.
- Double count · [storage cycle closure](../../tables/entries/storage-round-trip-efficiency.md) — Cycle closure is needed for the simple input-to-output ratio.
- Context · [stock](../../tables/entries/stock-flow-balance.md) — Stored energy can enter or leave an interval without passing the charge meter during it.

**Initial reading** · The reported equal states support the stated result on this boundary.

**Change one input** · A corrected ledger shows that the store ended with fifteen fewer kilowatt-hours than at the start.

**Known distortions in the account** · none found → inventory draw. All other check inputs stay fixed.

**Revised reading** · The meter ratio remains 0.90, but opening inventory also supplied energy. Withhold the closed-cycle interpretation.

Trace `overnight-cycle-initial` (complete) → `overnight-cycle-revised` (incomplete).

## Evening ramp

**Does the chart establish a ramp in demand remaining after solar generation?**

The chart shows total demand. Solar readings come from another clock an hour behind. The editor wants hourly changes in residual demand after solar only.

| Competing reading | Initially | After the change |
|---|---|---|
| The existing chart describes the requested ramp. | rejected | rejected |
| Both the quantity and the timestamps require correction. | selected | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Boundary | total load | net of solar | fail (unchanged) |
| Double count | clock mismatch | clock mismatch, repeated subtraction | fail → pass |

**Why these senses matter**

- Boundary · [residual net load](../../tables/entries/electric-net-load.md) — The requested ramp is in the remaining requirement.
- Double count · [time alignment](../../tables/entries/electric-net-load.md) — Hourly changes require aligned points and one subtraction.
- Context · [electrical power](../../tables/entries/electrical-quantity.md) — The plotted values are rates of electrical transfer over common intervals.

**Initial reading** · The total load trace and displaced solar readings cannot establish the residual change.

**Change one input** · The analyst aligns both clocks. The displayed chart still shows total demand.

**Known distortions in the account** · clock mismatch → none found. All other check inputs stay fixed.

**Revised reading** · The corrected records can now support a calculation. Subtract solar once and calculate the change in the residual before relabeling the chart.

Trace `evening-ramp-initial` (incomplete) → `evening-ramp-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
