# Which inventory number can this decision use?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `reconcile-the-stockroom`

**For whom** · An operations manager reconciling procurement, shipment and stock records.

Define the unit the decision acts on. Bring the relevant costs, shipments or movements onto that basis and verify the time convention before using a reported figure.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Unit | Basis in the report | matches | Basis required by the decision | — |
| Ledger | Items reconciled | covers every item in | Items the decision needs | — |

**Where to stop** · A good reconciliation supports a local quantity. Future shortages, reliability and customer experience call for further evidence.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Lot cost

**Can these rates enter the annual lot-size formula directly?**

The buyer lists steady annual demand and fixed cost per order. The carrying charge is given per unit per month. The model assumes instant replenishment and no shortages.

| Competing reading | Initially | After the change |
|---|---|---|
| The sheet uses compatible annual inputs. | rejected | selected |
| The carrying charge needs a time conversion. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Unit | per unit per month | per unit per year | fail → pass |
| Ledger | steady annual demand, fixed order cost | steady annual demand, fixed order cost | pass (unchanged) |

**Why these senses matter**

- Unit · [holding charge](../../tables/entries/economic-order-quantity.md) — The holding charge needs the same time horizon as demand.
- Ledger · [annual demand](../../tables/entries/economic-order-quantity.md) — The other inputs establish the stated order-cost term.
- Context · [accounting basis](../../tables/entries/cost-price-value-return.md) — A cost figure needs the convention under which it was accrued.

**Initial reading** · The monthly charge cannot enter the annual comparison unchanged.

**Change one input** · The finance team provides the annual carrying charge on the same per-unit basis.

**Basis in the report** · per unit per month → per unit per year. All other check inputs stay fixed.

**Revised reading** · The inputs now have compatible units for the simple lot-size calculation.

Trace `lot-cost-initial` (incomplete) → `lot-cost-revised` (complete).

## Complete order rate

**Can this rate certify complete orders shipped on time?**

The report counts whole orders and checks every line. It compares the promised ship date with the warehouse release date. The carrier handoff required by the contract occurs later.

| Competing reading | Initially | After the change |
|---|---|---|
| The rate implements the contracted shipping measure. | rejected | selected |
| The report uses the wrong event for timeliness. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Unit | whole orders | whole orders | pass (unchanged) |
| Ledger | every line, release date | every line, carrier handoff | fail → pass |

**Why these senses matter**

- Unit · [complete order](../../tables/entries/order-fill-rate.md) — A count of units alone would not implement the all-lines rule.
- Ledger · [promise event](../../tables/entries/order-fill-rate.md) — The promised shipping event is the carrier’s receipt.
- Context · [standard endpoint](../../tables/entries/service-standard.md) — A service endpoint specifies the moment that ends the clock.

**Initial reading** · The order test is correct. Release may precede actual shipment.

**Change one input** · The analyst joins each order to its carrier receipt and recomputes timeliness.

**Items reconciled** · every line, release date → every line, carrier handoff. All other check inputs stay fixed.

**Revised reading** · The recomputed measure now uses both the contract’s unit and endpoint.

Trace `complete-order-rate-initial` (incomplete) → `complete-order-rate-revised` (complete).

## Carton receipt

**Can we reconcile the count without posting a manual gain?**

The noon book lists 40 cartons of one item in bin B. At one the same bin holds 45. A five-carton receipt is documented but its physical movement time is missing.

| Competing reading | Initially | After the change |
|---|---|---|
| The receipt explains the entire difference. | unresolved | selected |
| The receipt falls outside the reconciliation window. | unresolved | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Unit | cartons in B | cartons in B | pass (unchanged) |
| Ledger | **unknown** | five received, inside window | unresolved → pass |

**Why these senses matter**

- Unit · [count scope](../../tables/entries/inventory-cutoff.md) — The same item and location must appear in both records.
- Ledger · [intervening movement](../../tables/entries/inventory-cutoff.md) — The receipt must have entered the bin after the snapshot and before counting.
- Context · [ingest timestamp](../../tables/entries/timestamp-semantics.md) — An ingest time on a ticket can lag behind actual shelf movement.

**Initial reading** · The quantity matches. The time of movement remains uncertain.

**Change one input** · A receiving log places the five cartons in bin B at twelve thirty.

**Items reconciled** · **unknown** → five received, inside window. All other check inputs stay fixed.

**Revised reading** · The timing accounts for the difference. Posting the original receipt once is sufficient.

Trace `carton-receipt-initial` (incomplete) → `carton-receipt-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
