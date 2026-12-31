# Which boundary explains the missing water?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `close-a-water-account`

**For whom** · A utility reader comparing aggregate records for demand, supply and return flows.

State the place, period and flow the account describes. Trace authorized uses and transfers across the boundary. Require a matching time scale and label unresolved amounts before describing a loss.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Scope | Reference boundary used in the account | matches | Boundary required by the question | — |
| Streams | Terms measured or reconciled | covers every item in | Terms the proposed account needs | — |

**Where to stop** · A reconciliation can identify unsupported attributions. The cases use fictional aggregate accounts and cannot establish actual infrastructure condition or a safe operating plan.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Public fountains

**Can the utility assign the remaining balance to estimated real losses?**

The annual system ledger reconciles input, billed uses and apparent losses on the same boundary. Storage is unchanged. A public fountain program has no invoices and its authorized consumption is missing.

| Competing reading | Initially | After the change |
|---|---|---|
| The residual already represents estimated real losses. | rejected | selected |
| An unbilled authorized use remains inside the residual. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Scope | annual system | annual system | pass (unchanged) |
| Streams | billed, apparent | billed, apparent, unbilled | fail → pass |

**Why these senses matter**

- Scope · [system water input](../../tables/entries/water-utility-losses.md) — The input and use totals share a period and service area.
- Streams · [authorized unbilled use](../../tables/entries/water-utility-losses.md) — A permitted unbilled use must be removed before attributing the residual to physical loss.
- Context · [balance](../../tables/entries/stock-flow-balance.md) — Transfers and consumption must be included on the same balance.

**Initial reading** · The residual still includes the public fountain program.

**Change one input** · The city supplies a metered annual fountain total covering all authorized unbilled use in this exercise.

**Terms measured or reconciled** · billed, apparent → billed, apparent, unbilled. All other check inputs stay fixed.

**Revised reading** · Subtract that total before reporting the residual as an estimate of real loss. Retain the measurement caveat.

Trace `public-fountains-initial` (incomplete) → `public-fountains-revised` (complete).

## Town maximum

**Does the reported maximum answer the question about the busiest clock hour?**

The town has complete hourly logs for all seven days. The report selects the highest daily average expressed per hour. The question asks for the largest single clock-hour rate.

| Competing reading | Initially | After the change |
|---|---|---|
| The reported number is the requested peak. | rejected | selected |
| The number smooths demand across a day. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Scope | daily average | clock hour | fail → pass |
| Streams | weekdays, weekend | weekdays, weekend | pass (unchanged) |

**Why these senses matter**

- Scope · [peak hour demand](../../tables/entries/water-demand-peak.md) — The interval used for selection defines the peak.
- Streams · [demand window](../../tables/entries/water-demand-peak.md) — The logs cover the full comparison week.
- Context · [time interval](../../tables/entries/temporal-organization.md) — A common hourly unit can conceal different averaging intervals.

**Initial reading** · The records are sufficient, but the chosen summary selects a daily average.

**Change one input** · The analyst selects the largest of the 168 individual hourly rates.

**Reference boundary used in the account** · daily average → clock hour. All other check inputs stay fixed.

**Revised reading** · The corrected statistic answers the clock-hour question for that week. A rolling-hour maximum would require its own rule.

Trace `town-maximum-initial` (incomplete) → `town-maximum-revised` (complete).

## Seasonal store

**Can the reader estimate seasonal consumption from the published balance?**

The same service area reports withdrawals, returns and zero storage change for the season. The exercise excludes transfers. The reader needs all three terms.

| Competing reading | Initially | After the change |
|---|---|---|
| The account supports a residual consumption estimate. | selected | unresolved |
| Unreported storage could distort the residual. | retained-option | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Scope | same area | same area | pass (unchanged) |
| Streams | withdrawal, return, storage | withdrawal, return, storage | pass → fail |

**Why these senses matter**

- Scope · [water return](../../tables/entries/water-withdrawal-consumption.md) — Only water returning to the stated system is credited in this account.
- Streams · [water storage change](../../tables/entries/water-withdrawal-consumption.md) — The estimate depends on the difference in stored quantity as well as the flows.
- Context · [accumulation](../../tables/entries/stock-flow-balance.md) — An increase in inventory absorbs some of the difference between flows.

**Initial reading** · The published account supports the estimate assuming the reported zero change is measured.

**Change one input** · A footnote confirms that zero was a placeholder and neither endpoint inventory was available.

**Terms measured or reconciled** · withdrawal, return, storage → withdrawal, return. All other check inputs stay fixed.

**Revised reading** · Withdrawals and returns still support a flow difference. Consumption is unresolved without the storage term.

Trace `seasonal-store-initial` (complete) → `seasonal-store-revised` (incomplete).

## Ridge town

**Does the town account identify surface contributions and transfers for the east outlet?**

The account uses a municipal boundary across the ridge. It lists local runoff but omits a documented import from the west. Review asks for the east drainage area plus recorded transfers.

| Competing reading | Initially | After the change |
|---|---|---|
| The municipal account covers the east basin requirement. | rejected | rejected |
| The spatial boundary and transfer account both need revision. | selected | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Scope | municipality | east drainage area | fail → pass |
| Streams | runoff | runoff, transfer | fail (unchanged) |

**Why these senses matter**

- Scope · [basin service overlap](../../tables/entries/interbasin-water-transfer.md) — The requested land area is selected by drainage to the east outlet.
- Streams · [interbasin transfer](../../tables/entries/interbasin-water-transfer.md) — The import reaches the account by a path outside surface flow.
- Context · [regional delineation](../../tables/entries/regionalization.md) — A regional boundary must follow the defining relation for this question.

**Initial reading** · The account crosses the divide and misses an import.

**Change one input** · The runoff layer is redrawn for the land draining to the east outlet without revising the flow ledger.

**Reference boundary used in the account** · municipality → east drainage area. All other check inputs stay fixed.

**Revised reading** · The mapped area now matches. Include the cross-basin transfer before closing the water account.

Trace `ridge-town-initial` (incomplete) → `ridge-town-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
