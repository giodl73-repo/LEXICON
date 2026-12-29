# Where does the service run short?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `binding-capacity`

**For whom** · An operator checking whether a promised service fits in a fixed window.

Choose the delivered unit at the point of use. Match demand and capacity to the same window. Compare usable capacity after losses with demand including any backlog due in the window. Report the margin and identify the limiting stage.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Window | Capacity window | matches | Demand window | — |
| Margin | Usable units | is at least | Units due | service units within the case |

**Where to stop** · An aggregate margin says little about within-window timing. These examples assume the listed units are interchangeable and available when needed. A real schedule also needs a sequencing check.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Returns desk

**Can the gallery clear every return due this hour?**

The desk can close 12 loans before noon. Nine more books will arrive before 11:15 and five are already waiting. Every return takes one slot.

| Competing reading | Initially | After the change |
|---|---|---|
| There is capacity to spare after clearing every return. | rejected | selected |
| The opening backlog pushes work beyond available slots. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Window | 11 to noon | 11 to noon | pass (unchanged) |
| Margin | 12 | 14 | fail → pass |

**Why these senses matter**

- Window · [arrival process](../../tables/entries/bottleneck-queue.md) — Arrivals and the promise use one hour.
- Margin · [waiting backlog](../../tables/entries/bottleneck-queue.md) — Nine arrivals plus five waiting make fourteen closures due.
- Context · [demand](../../tables/entries/operational-resource-capacity-demand.md) — The service promise includes work already queued as well as expected arrivals.

**Initial reading** · The desk is two slots short. The nine new arrivals alone hide the backlog.

**Change one input** · A second clerk can handle three complete returns in parallel in the same hour.

**Usable units** · 12 → 15. All other check inputs stay fixed.

**Revised reading** · Fifteen slots cover fourteen returns with one to spare. The extra clerk helps only if the scanner is also available.

Trace `returns-desk-initial` (incomplete) → `returns-desk-revised` (complete).

## Pump window

**Can the reserve pump maintain the promised output through the inspection?**

The main pump is offline for six hours. A reserve is rated at 120 units over eight hours. The service promise calls for 100 usable units during the six-hour inspection.

| Competing reading | Initially | After the change |
|---|---|---|
| The pump can deliver 120 units in the inspection period. | unresolved | selected |
| The only available output figure uses a longer interval than the outage. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Window | eight hours | six hours | fail → pass |
| Margin | 120 | 100 | pass (unchanged) |

**Why these senses matter**

- Window · [maintenance window](../../tables/entries/maintenance-threshold.md) — The intervention window fixes how long the reserve can contribute.
- Margin · [service level](../../tables/entries/infrastructure-service.md) — Use output at the delivery point.
- Context · [network redundancy](../../tables/entries/infrastructure-service.md) — The reserve is an alternative path only while it can supply the service.
- Context · [availability](../../tables/entries/dependability-reliability-availability-resilience.md) — The condition of an individual pump and the availability of the service are different questions.

**Initial reading** · Withhold the margin. A uniform eight-hour rate would give only 90 units in six hours. Test the actual setting.

**Change one input** · A six-hour test independently delivers the full 120 units by using the reserve’s higher operating setting.

**Capacity window** · eight hours → six hours. All other check inputs stay fixed.

**Revised reading** · The measured six-hour output leaves twenty units in the stated window. Check shorter interruptions separately.

Trace `pump-window-initial` (incomplete) → `pump-window-revised` (complete).

## Buffer stock

**Will stored energy cover demand until the next delivery?**

The depot holds 90 energy units. The next delivery is due in three days and demand is 25 useful units each day. Conversion losses have yet to be measured.

| Competing reading | Initially | After the change |
|---|---|---|
| Stored energy gives fifteen units of slack. | unresolved | rejected |
| Losses could consume the buffer before replenishment. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Window | three days | three days | pass (unchanged) |
| Margin | **unknown** | 75 | unresolved → fail |

**Why these senses matter**

- Window · [replenishment lead time](../../tables/entries/lead-time-buffer.md) — The lead time defines the buffer period.
- Margin · [useful energy output](../../tables/entries/energy-service.md) — Compare useful output with three days of end-use demand.
- Context · [lead time demand](../../tables/entries/lead-time-buffer.md) — Total useful demand is 25 times three for this forecast.

**Initial reading** · Do not subtract useful demand from stored input. Obtain delivered output for this store and conversion setting.

**Change one input** · A conversion test finds that the 90 stored units provide 72 useful units.

**Usable units** · **unknown** → 72. All other check inputs stay fixed.

**Revised reading** · Usable supply falls three units short. Demand reduction or an earlier delivery would have to cover the gap.

Trace `buffer-stock-initial` (incomplete) → `buffer-stock-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
