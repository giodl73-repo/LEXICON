# Can these totals be compared directly?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `same-counting-rule`

**For whom** · A researcher checking an apparent difference between two statistical returns.

State what contributes one unit, then write the rule that allocates the unit to the reporting period or class. Translate both returns to that common basis before subtracting.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Unit | Unit in the incoming return | matches | Unit in the comparison return | — |
| Basis | Incoming assignment rule | matches | Comparison assignment rule | — |

**Where to stop** · A passing comparison establishes comparable definitions for the specified question. It still needs coverage checks, and aggregate changes can hide changes in the mix of groups.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Two kitchens

**Did the alley gain twelve households in a year?**

The older return lists 50 occupied dwellings. The new return lists 62 housekeeping groups at the same festival census date. Shared homes can contain two kitchens.

| Competing reading | Initially | After the change |
|---|---|---|
| The number of occupied homes rose by twelve. | unresolved | rejected |
| A change of counting unit split some occupied homes. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Unit | housekeeping group | occupied dwelling | fail → pass |
| Basis | usual residence on census day | usual residence on census day | pass (unchanged) |

**Why these senses matter**

- Unit · [housekeeping unit](../../tables/entries/household-dwelling.md) — Separate budgets can generate more than one group in a dwelling.
- Basis · [residence rule](../../tables/entries/census-coverage.md) — Both years use the same residence rule.
- Context · [residency](../../tables/entries/citizenship-nationality-residency-membership-political-status.md) — Usual residence assigns a person to a return. It leaves the grouping of residents into households open.

**Initial reading** · Subtracting the published totals mixes units. Obtain the address-to-group crosswalk.

**Change one input** · A linked dwelling tabulation for the later year shows 50 occupied units containing the 62 groups.

**Unit in the incoming return** · housekeeping group → occupied dwelling. All other check inputs stay fixed.

**Revised reading** · The comparable dwelling count is unchanged. Twelve is the difference between later groups and later dwellings. Growth in groups still needs the earlier group count.

Trace `two-kitchens-initial` (incomplete) → `two-kitchens-revised` (complete).

## Returning workers

**Did twice as many workers move to the district this year?**

One report counts 60 distinct workers who spent a night in the district in spring. The comparison reports 30 distinct workers changing usual residence during the full previous year. Seasonal workers make repeated trips.

| Competing reading | Initially | After the change |
|---|---|---|
| The annual count of workers changing residence doubled. | unresolved | rejected |
| Temporary stays and different observation windows create the apparent increase. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Unit | individual worker | individual worker | pass (unchanged) |
| Basis | spring overnight stay | full-year residence change | fail → pass |

**Why these senses matter**

- Unit · [statistical labor status](../../tables/entries/labor-status-quality.md) — The records count people once despite multiple jobs.
- Basis · [circular mobility](../../tables/entries/mobility-displacement.md) — A return trip in the spring window need not change usual residence.

**Initial reading** · Hold the ratio. Request the same migration rule for a full year on each side.

**Change one input** · A supplementary annual return counts 24 workers under the earlier residence rule.

**Incoming assignment rule** · spring overnight stay → full-year residence change. All other check inputs stay fixed.

**Revised reading** · Under matched windows and the residence rule, the count fell from 30 to 24. The spring count still describes a different question.

Trace `returning-workers-initial` (incomplete) → `returning-workers-revised` (complete).

## Market fee

**Did the fee burden shift toward lower-income households?**

The earlier survey assigns fees to households bearing higher prices. The later summary counts the same household unit but omits how charges were allocated across income bands. Shops submit the fees.

| Competing reading | Initially | After the change |
|---|---|---|
| The later household shares reflect price burdens on buyers. | unresolved | rejected |
| The summary may assign charges to shop owners as remitters. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Unit | household | household | pass (unchanged) |
| Basis | **unknown** | estimated price burden | unresolved → fail |

**Why these senses matter**

- Unit · [stratifying variable](../../tables/entries/stratification-aggregation.md) — The intended strata are household income bands.
- Basis · [economic incidence](../../tables/entries/public-finance-incidence.md) — An incidence study must specify who bears a cost.
- Context · [tax pass through](../../tables/entries/public-finance-incidence.md) — A receipt shows payment. Buyer burden depends on changes in prices.
- Context · [price](../../tables/entries/cost-price-value-return.md) — A higher price to customers is one route by which shop costs can reach other households.

**Initial reading** · Obtain the allocation note before comparing household shares. The unit alone cannot identify the incidence basis.

**Change one input** · The codebook assigns charges to proprietor households using remittance slips.

**Incoming assignment rule** · **unknown** → shop remittance. All other check inputs stay fixed.

**Revised reading** · The returns measure different sides of the payment. Estimate pass-through on a common basis before using the change as a distributional result.

Trace `market-fee-initial` (incomplete) → `market-fee-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
