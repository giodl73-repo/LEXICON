# What happens when the next unit or round feeds back into the calculation?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `check-the-economic-response`

**For whom** · A reader examining a cost curve, a pay settlement or a fiscal projection.

Match the change in the claim to the unit and period in the evidence. Look for the intermediate steps through which the response would occur. Test what happens when one link is absent.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Comparison | Basis of the observation | matches | Basis assumed by the argument | — |
| Links | Steps or conditions actually supported | covers every item in | Steps needed by the proposed response | — |

**Where to stop** · A comparison can fit a mechanism without showing that it dominates other forces. State what is held fixed and stop at the observed range.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Can the two wage settlements be compared in constant purchasing power?](#pay-comparison)

## Workshop batches

**Does the observed batch schedule fit discrete convexity in output?**

The added costs of three successive equal batches are 20, 30 and 50 credits. They refer to one production line in the same shift.

| Competing reading | Initially | After the change |
|---|---|---|
| The observed increments are nondecreasing. | selected | rejected |
| The last increment falls below its predecessor. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Comparison | equal batches | equal batches | pass (unchanged) |
| Links | second at least first, third at least second | second at least first, third at least second | pass → fail |

**Why these senses matter**

- Comparison · [output domain](../../tables/entries/convex-production-cost.md) — Each step adds the same output.
- Links · [cost curvature](../../tables/entries/convex-production-cost.md) — The comparisons are 30 against 20 and 50 against 30.
- Context · [incremental unit cost](../../tables/entries/marginal-cost.md) — Incremental cost per unit is directly comparable when each increment has the same size.

**Initial reading** · These sampled steps meet the discrete condition.

**Change one input** · The last cost was a cumulative invoice adjustment. The corrected third increment is 25 credits.

**Steps or conditions actually supported** · second at least first, third at least second → second at least first. All other check inputs stay fixed.

**Revised reading** · The fall from 30 to 25 breaks the condition across those batches.

Trace `workshop-batches-initial` (complete) → `workshop-batches-revised` (incomplete).

## Second settlement

**Does this example include a return from selling prices to the next wage round?**

In a stipulated workshop model, higher unit labor costs raise the list price. The agreement indexes the next wage adjustment to this price and the adjustment occurs.

| Competing reading | Initially | After the change |
|---|---|---|
| The model closes the loop back to wages. | selected | rejected |
| It ends after a price adjustment. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Comparison | cost passed into price | cost passed into price | pass (unchanged) |
| Links | index clause, second wage change | index clause, second wage change | pass → fail |

**Why these senses matter**

- Comparison · [pricing pass through](../../tables/entries/wage-price-feedback.md) — The model explicitly passes the labor cost change into the list price.
- Links · [wage reopening](../../tables/entries/wage-price-feedback.md) — Both the contractual link and the resulting further wage change are given.
- Context · [real change](../../tables/entries/real-nominal-value.md) — A nominal rise can recover earlier purchasing power without increasing real pay.

**Initial reading** · The model exhibits one complete feedback round. Persistence would require more evidence.

**Change one input** · Before the new round the parties suspend the index clause and wages stay unchanged.

**Steps or conditions actually supported** · index clause, second wage change → clause suspended. All other check inputs stay fixed.

**Revised reading** · The model now stops at the price increase. The proposed next link is absent.

Trace `second-settlement-initial` (complete) → `second-settlement-revised` (incomplete).

## Budget receipts

**Does this forecast justify an improvement smaller than the cut itself?**

A national projection reduces purchases by 100 units. It specifies lower supplier income and a linked decline of 20 in tax receipts, with no other changes.

| Competing reading | Initially | After the change |
|---|---|---|
| The projection supports a net improvement of 80. | selected | rejected |
| The stated changes improve the balance by the full 100. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Comparison | national budget | national budget | pass (unchanged) |
| Links | supplier income falls, receipts down twenty | supplier income falls, receipts down twenty | pass → fail |

**Why these senses matter**

- Comparison · [budget sector](../../tables/entries/fiscal-feedback.md) — The tax receipts and purchase cut belong to the same government.
- Links · [tax base return](../../tables/entries/fiscal-feedback.md) — Both links are specified in the projection.
- Context · [cash outlay](../../tables/entries/public-budget-stages.md) — A change to an actual outlay can have consequences beyond its initial cash amount.

**Initial reading** · Subtract the reduction in receipts from the direct saving.

**Change one input** · All affected income is exempt in the revised model, and receipts stay flat.

**Steps or conditions actually supported** · supplier income falls, receipts down twenty → supplier income falls, receipts unchanged. All other check inputs stay fixed.

**Revised reading** · With the return channel removed and all else fixed, the balance improves by 100.

Trace `budget-receipts-initial` (complete) → `budget-receipts-revised` (incomplete).

## Pay comparison

**Can the two wage settlements be compared in constant purchasing power?**

The office deflates both settlements to the same base year. The comparison uses a common expenditure basket with documented weights for both periods.

| Competing reading | Initially | After the change |
|---|---|---|
| The office has supplied the basis for a like-for-like comparison. | selected | rejected |
| One figure still uses a different price basis. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Comparison | common base year | common base year | pass → fail |
| Links | same basket, documented weights | same basket, documented weights | pass (unchanged) |

**Why these senses matter**

- Comparison · [constant price basis](../../tables/entries/real-nominal-value.md) — Both figures use the same reference prices.
- Links · [basket weight](../../tables/entries/consumer-price-basket.md) — The specified purchasing-power comparison requires those common weights.
- Context · [nominal pay response](../../tables/entries/wage-price-feedback.md) — The announced pay change is a money amount before adjustment for prices.

**Initial reading** · The deflated changes can be compared for this basket.

**Change one input** · One settlement is found to be in its own year’s prices despite the shared basket.

**Basis of the observation** · common base year → different base years. All other check inputs stay fixed.

**Revised reading** · Rebase it before comparing the two figures.

Trace `pay-comparison-initial` (complete) → `pay-comparison-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
