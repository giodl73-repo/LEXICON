# What could this historical sum buy?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `price-the-past`

**For whom** · A local historian explaining an old account without a misleading modern equivalent.

State what one unit represents in this place and period. Require a matched quotation and the conversion information appropriate to the question. Report the comparison with its original unit.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Basis | Basis of the supplied value | matches | Basis requested | — |
| Inputs | Information supplied | covers every item in | Information needed for the comparison | — |

**Where to stop** · These illustrations concern invented historical accounts. They recover specific ratios under the stated assumptions. A present-day valuation would need a new question and evidence.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Can a price of eight be called the market's median sale price?](#three-stalls)

## Bakers gift

**Could the town gift buy fifty standard loaves at that market?**

The gift was 100 tokens. A loaf quotation of two tokens comes from a wholesale market in the same week. The label asks about the local retail counter.

| Competing reading | Initially | After the change |
|---|---|---|
| The quotation supports fifty retail loaves. | rejected | selected |
| The price belongs to another market level. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | wholesale | retail | fail → pass |
| Inputs | gift, loaf price, week | gift, loaf price, week | pass (unchanged) |

**Why these senses matter**

- Basis · [worth question](../../tables/entries/historical-worth.md) — The intended equivalent concerns a consumer purchase.
- Inputs · [historical benchmark](../../tables/entries/historical-worth.md) — A matched item, period and sum support the division.
- Context · [consumer coverage](../../tables/entries/consumer-price-basket.md) — The relevant buyers determine which prices belong in a comparison.

**Initial reading** · The arithmetic gives fifty at the wholesale price. Retail access remains open.

**Change one input** · A shop register confirms a retail price of two tokens for the same loaf that week.

**Basis of the supplied value** · wholesale → retail. All other check inputs stay fixed.

**Revised reading** · The gift equaled fifty such loaves at that counter. The result does not price the whole household budget.

Trace `bakers-gift-initial` (incomplete) → `bakers-gift-revised` (complete).

## Six shifts

**Does the saw cost six paid days at the yard?**

The yard pays five coins per day in cash. The saw is priced at thirty. The dated yard list and tool bill concern the same season.

| Competing reading | Initially | After the change |
|---|---|---|
| Six paid days match the price. | selected | rejected |
| The quotation describes a longer pay period. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | day | day | pass → fail |
| Inputs | cash rate, tool price, season | cash rate, tool price, season | pass (unchanged) |

**Why these senses matter**

- Basis · [historical day](../../tables/entries/historical-wage-equivalent.md) — The rate must cover the stated labor unit.
- Inputs · [workday price](../../tables/entries/historical-wage-equivalent.md) — The calculation needs matched pay and price records.
- Context · [actual work interval](../../tables/entries/hours-actually-worked.md) — A paid unit can include time outside actual work.

**Initial reading** · Thirty divided by five gives six paid days.

**Change one input** · A missing heading shows that five coins covered half a week of work.

**Basis of the supplied value** · day → half week. All other check inputs stay fixed.

**Revised reading** · The price equals six half-week payments. The number of paid days per half week is missing.

Trace `six-shifts-initial` (complete) → `six-shifts-revised` (incomplete).

## Mill basket

**Can the mill's six baskets be converted to ninety liters?**

A dated grain entry names six baskets. The account is local. A glossary gives 15 liters but no record connects that value to the mill's market.

| Competing reading | Initially | After the change |
|---|---|---|
| The evidence supports ninety liters. | rejected | selected |
| The conversion still lacks a local basis. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | grain | grain | pass (unchanged) |
| Inputs | date, glossary | date, market rule | fail → pass |

**Why these senses matter**

- Basis · [measure commodity](../../tables/entries/historical-measures.md) — The mill uses a different convention for fruit.
- Inputs · [measure equivalent](../../tables/entries/historical-measures.md) — The proposed factor needs a source for this market and period.
- Context · [conversion factor](../../tables/entries/quantity-value-unit-conversion.md) — The multiplier has meaning only after the source unit is identified.

**Initial reading** · The product is ninety under the proposed factor. Its applicability is unproved.

**Change one input** · A market schedule for that year gives the same 15-liter capacity for a grain basket.

**Information supplied** · date, glossary → date, glossary, market rule. All other check inputs stay fixed.

**Revised reading** · Six local baskets now support ninety liters under the recorded rule.

Trace `mill-basket-initial` (incomplete) → `mill-basket-revised` (complete).

## Three stalls

**Can a price of eight be called the market's median sale price?**

Three stalls report completed sales at five, eight and twenty tokens for the same unit. The summary assumes one sale from each stall.

| Competing reading | Initially | After the change |
|---|---|---|
| Eight is the median of the three sales. | selected | rejected |
| The number describes posted offers. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | completed sales | completed sales | pass → fail |
| Inputs | three amounts, common unit | three amounts, common unit | pass (unchanged) |

**Why these senses matter**

- Basis · [price](../../tables/entries/cost-price-value-return.md) — Only realized prices enter this question.
- Inputs · [median](../../tables/entries/statistical-summary-interval.md) — Sorting the three comparable observations identifies the middle one.
- Context · [historical benchmark](../../tables/entries/historical-worth.md) — A historical yardstick needs a defined kind of price.

**Initial reading** · The middle of five, eight and twenty is eight. The mean is eleven.

**Change one input** · A key to the ledger identifies all three as posted offers with no transaction recorded.

**Basis of the supplied value** · completed sales → asking prices. All other check inputs stay fixed.

**Revised reading** · Eight remains the median asking price. The median sale price is unknown.

Trace `three-stalls-initial` (complete) → `three-stalls-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
