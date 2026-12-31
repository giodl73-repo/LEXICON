# What was counted in the performance promise?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `audit-the-cost-unit`

**For whom** · A reviewer comparing estimates of the resources a task will consume.

Identify the objects on the horizontal axis. Then check which work the numerator includes and over what interval it was accumulated. Accept a comparison only on the requested basis.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Basis | Reported input or unit | matches | Unit in the promise | — |
| Charges | Items charged to the run | covers every item in | Items required by the comparison | — |

**Where to stop** · A correct accounting convention can still hide variation. Look for the slowest operation before using a total to promise a deadline.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Do two depots use the same accounting for diesel per delivery?](#depot-fuel)

## Capacity columns

**Does the planner report work against the length of its input?**

A benchmark takes a binary budget. Its plotted size is the budget value. The counter includes the initial cell and all later capacity cells.

| Competing reading | Initially | After the change |
|---|---|---|
| The chart shows cell visits against binary length. | rejected | selected |
| The chart uses a different size measure or leaves visits out. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | budget units | binary digits | fail → pass |
| Charges | zero, positive capacities | zero, positive capacities | pass (unchanged) |

**Why these senses matter**

- Basis · [argument length](../../tables/entries/encoded-input-length.md) — The reader wants the space needed to write the budget.
- Charges · [iteration range](../../tables/entries/encoded-input-length.md) — The loop visits every capacity including zero.
- Context · [number](../../tables/entries/number-numeral-quantity-magnitude-measurement.md) — Different numeral lengths can carry the same quantity under other conventions.

**Initial reading** · The counter is complete but the horizontal scale hides growth in the number of digits.

**Change one input** · The editor replots the same visits against the number of bits used in each budget.

**Reported input or unit** · budget units → binary digits. All other check inputs stay fixed.

**Revised reading** · The plot now shows the requested dependence. A straight line on the old axes offers no such guarantee.

Trace `capacity-columns-initial` (incomplete) → `capacity-columns-revised` (complete).

## Resize ledger

**Is the reported cost per append fully charged?**

A test covers nine appends from an empty list with one free slot. The logger counts new writes. Its settings for copies are unavailable.

| Competing reading | Initially | After the change |
|---|---|---|
| The figure includes all item writes over the sequence. | unresolved | rejected |
| The figure leaves some item writes uncharged. | unresolved | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | nine calls from empty | nine calls from empty | pass (unchanged) |
| Charges | **unknown** | new writes, copies | unresolved → fail |

**Why these senses matter**

- Basis · [amortization horizon](../../tables/entries/amortized-operation.md) — The starting state and endpoint determine which calls may share the cost.
- Charges · [resize charge](../../tables/entries/amortized-operation.md) — Moving old items to a larger array also writes items.
- Context · [consumption](../../tables/entries/operational-resource-capacity-demand.md) — Resource consumption includes work the caller never requests explicitly.

**Initial reading** · The denominator fits. Whether the logger paid for the moves remains open.

**Change one input** · The logger configuration shows that bulk copies bypass its counter.

**Items charged to the run** · **unknown** → new writes. All other check inputs stay fixed.

**Revised reading** · The nine recorded writes understate the 24 item writes in this run.

Trace `resize-ledger-initial` (incomplete) → `resize-ledger-revised` (incomplete).

## Block meter

**Can we compare the two traversals by block fills?**

The simulator reports aligned four-word blocks. It counts both first visits and return visits after eviction. The comparison calls for all fills of those blocks.

| Competing reading | Initially | After the change |
|---|---|---|
| The simulator measures the requested traffic. | selected | rejected |
| Its unit or exclusions distort the comparison. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | four-word block | four-word block | pass (unchanged) |
| Charges | first fills, refills | first fills, refills | pass → fail |

**Why these senses matter**

- Basis · [fetch block](../../tables/entries/memory-locality.md) — A word request and a block fill can represent different amounts of data.
- Charges · [traffic count](../../tables/entries/memory-locality.md) — An evicted block must be fetched again if revisited.
- Context · [resource](../../tables/entries/software-module-service-resource.md) — The constrained resource here is traffic across the cache boundary.

**Initial reading** · Both the initial fetch and later replacements are charged.

**Change one input** · A setting now suppresses repeat loads of previously seen addresses.

**Items charged to the run** · first fills, refills → first fills. All other check inputs stay fixed.

**Revised reading** · The alternating traversal can look as cheap as the sequential one because the log lost refills.

Trace `block-meter-initial` (complete) → `block-meter-revised` (incomplete).

## Depot fuel

**Do two depots use the same accounting for diesel per delivery?**

Each depot divides its recorded fuel by completed drops. The east depot includes loaded journeys and empty returns. The west report lists loaded journeys alone.

| Competing reading | Initially | After the change |
|---|---|---|
| The west figure is comparable to the east figure. | rejected | selected |
| The west figure uses a narrower accounting boundary. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | completed drop | completed drop | pass (unchanged) |
| Charges | loaded | loaded, return | fail → pass |

**Why these senses matter**

- Basis · [unit rate](../../tables/entries/comparative-quantity.md) — The unit rate must use the same denominator at both depots.
- Charges · [consumption](../../tables/entries/operational-resource-capacity-demand.md) — Both legs consume the fuel included in the east report.
- Context · [amortization horizon](../../tables/entries/amortized-operation.md) — The sequence can include work between paid calls just as a route includes travel between deliveries.

**Initial reading** · The west calculation omits fuel burned coming back.

**Change one input** · A revised meter export includes all empty return legs for the same completed drops.

**Items charged to the run** · loaded → loaded, return. All other check inputs stay fixed.

**Revised reading** · Both figures now charge the same kinds of travel per completed drop. Route length may still explain a difference.

Trace `depot-fuel-initial` (incomplete) → `depot-fuel-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
