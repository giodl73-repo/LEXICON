# Where did the usable harvest go?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `account-for-a-harvest`

**For whom** · A grower reconciling a harvest sheet, a store inventory and a buyer's report.

Follow one lot through weighing, storage and grading. Define what counts as usable at the comparison point. Reconcile transfers and use a common measurement basis before attributing the difference to a loss.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Basis | Basis of the reported quantity | matches | Basis required for comparison | — |
| Ledger | Reconciled records for this lot | covers every item in | Records needed to support the statement | — |

**Where to stop** · A smaller accepted quantity can reflect a new specification or water content. These checks support an account of the difference without assigning fault.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Packing house

**Did the store physically lose all 30 crates missing from the fresh order?**

One hundred full crates enter a store. Seventy still qualify for the fresh order. The closing ledger reports 70 physical crates and no other destinations. The rule compares identical full-crate units with no movements in or out.

| Competing reading | Initially | After the change |
|---|---|---|
| The record supports a shortage of 30 physical crates. | selected | unresolved |
| Some of the shortfall may instead be fruit excluded from the order. | retained-option | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | physical crates | physical crates | pass → fail |
| Ledger | intake, close, transfers | intake, close, transfers | pass (unchanged) |

**Why these senses matter**

- Basis · [physical shrinkage](../../tables/entries/postharvest-loss.md) — A physical shortage requires an inventory count independent of grade.
- Ledger · [harvest intake](../../tables/entries/postharvest-loss.md) — These entries define the balance for the lot.
- Context · [balance](../../tables/entries/stock-flow-balance.md) — With no transfers, the intake and closing quantities determine the apparent shortage.

**Initial reading** · On its original label the closing count supports a physical difference of 30 crates.

**Change one input** · The storekeeper identifies the closing column as fresh-grade stock. Other grades were omitted.

**Basis of the reported quantity** · physical crates → fresh grade crates. All other check inputs stay fixed.

**Revised reading** · The fresh-order shortfall stands. A physical shortage is unresolved until all grades are counted.

Trace `packing-house-initial` (complete) → `packing-house-revised` (incomplete).

## Final pick

**Can the two plots be ranked by whole-season marketable yield?**

Both sheets give qualifying kilograms per harvested hectare under one buyer rule. The north plot includes its final pick. The south sheet stops after the first two of three picks.

| Competing reading | Initially | After the change |
|---|---|---|
| The reported rates support a seasonal ranking. | rejected | selected |
| The missing south pick could change the ranking. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | accepted per harvested hectare | accepted per harvested hectare | pass (unchanged) |
| Ledger | north complete, south partial | north complete, south complete | fail → pass |

**Why these senses matter**

- Basis · [marketable yield rate](../../tables/entries/marketable-yield.md) — Both reported rates use the same land and output basis.
- Ledger · [picking window](../../tables/entries/marketable-yield.md) — Seasonal output requires all eligible picks on each side.
- Context · [unit rate](../../tables/entries/comparative-quantity.md) — The common area denominator allows a rate comparison after the totals are complete.

**Initial reading** · The reported rates describe different harvest windows.

**Change one input** · The missing south pick is added under the original grade and area rules.

**Reconciled records for this lot** · north complete, south partial → north complete, south complete. All other check inputs stay fixed.

**Revised reading** · The seasonal rates can now be ranked. Retain the final pick in the calculation record.

Trace `final-pick-initial` (incomplete) → `final-pick-revised` (complete).

## Dry tonnes

**Does the store have enough evidence to compare the two dry matter totals?**

The intake moisture is on a wet basis. A later ticket labels its reading dry basis. Both weights and moisture figures are present. The worksheet expects wet-basis inputs.

| Competing reading | Initially | After the change |
|---|---|---|
| The values can be entered directly in the worksheet. | rejected | selected |
| The later fraction needs conversion or clarification. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | dry basis | wet basis | fail → pass |
| Ledger | weights, moisture readings | weights, moisture readings | pass (unchanged) |

**Why these senses matter**

- Basis · [wet basis moisture](../../tables/entries/grain-moisture-basis.md) — The worksheet subtracts a fraction of total wet mass.
- Ledger · [grain dry matter](../../tables/entries/grain-moisture-basis.md) — The two kinds of observation are necessary to recover dry matter.
- Context · [mass fraction](../../tables/entries/amount-concentration-composition.md) — The fraction depends on what mass appears in its denominator.

**Initial reading** · Entering the later value as written would mix denominators.

**Change one input** · The issuing office supplies a converted wet-basis reading for the second ticket.

**Basis of the reported quantity** · dry basis → wet basis. All other check inputs stay fixed.

**Revised reading** · Both entries now fit the worksheet. Compare the calculated dry matter totals before attributing any loss.

Trace `dry-tonnes-initial` (incomplete) → `dry-tonnes-revised` (complete).

## Juice contract

**Does the inspection support acceptance under the processing contract?**

A fresh-market inspection lists a total defect count. The processing contract has separate overall and severe limits. The recorded sample lacks a severe count.

| Competing reading | Initially | After the change |
|---|---|---|
| The inspection certifies this processing lot. | rejected | rejected |
| Both the grade and the category evidence need review. | selected | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | fresh market | processing | fail → pass |
| Ledger | overall | overall, severe | fail (unchanged) |

**Why these senses matter**

- Basis · [grade specification](../../tables/entries/produce-lot-grade.md) — The claim concerns a different intended use from the inspected grade.
- Ledger · [lot tolerance](../../tables/entries/produce-lot-grade.md) — The contract requires an independent check of severe defects.
- Context · [criterion](../../tables/entries/evaluation-measure-scale-criterion.md) — Acceptance is governed by the applicable decision criterion.

**Initial reading** · The fresh-market result and incomplete category counts cannot establish contract compliance.

**Change one input** · The inspector locates the matching processing worksheet for the same sample. Its severe field is still blank.

**Basis of the reported quantity** · fresh market → processing. All other check inputs stay fixed.

**Revised reading** · The standard now matches. Acceptance still waits on a severe-defect count.

Trace `juice-contract-initial` (incomplete) → `juice-contract-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
