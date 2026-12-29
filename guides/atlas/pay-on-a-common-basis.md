# Can these two earnings figures be compared as stated?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `pay-on-a-common-basis`

**For whom** · A researcher checking the caption on an earnings chart.

Choose the pay concept and unit of comparison. Match the numbers to that basis, then check which workers, periods and calculation details are documented. Restate a narrower claim if the broader comparison fails.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Basis | Comparison basis in the data | matches | Basis in the caption | — |
| Support | Documented elements | covers every item in | Elements needed for the calculation | — |

**Where to stop** · The cases use fictional payroll amounts. A descriptive difference cannot identify its causes or determine the pay due to a particular person.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Train ticket

**Does the editor's displayed figure represent weekly net earnings?**

The exercise counts gross pay less deductions. The statement gives 500 gross, 70 deducted and 20 of reimbursed travel. The editor used the deposit of 450.

| Competing reading | Initially | After the change |
|---|---|---|
| The display matches the net pay rule. | rejected | selected |
| The displayed figure includes a reimbursement. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | bank deposit | gross less deductions | fail → pass |
| Support | gross, deductions, week | gross, deductions, week | pass (unchanged) |

**Why these senses matter**

- Basis · [net earnings basis](../../tables/entries/gross-net-earnings.md) — The deposit includes a separate flow.
- Support · [worker deductions](../../tables/entries/gross-net-earnings.md) — The file supports reconstruction of the requested figure.
- Context · [accounting basis](../../tables/entries/cost-price-value-return.md) — The boundary between pay and other transfers matters to the account.

**Initial reading** · Replace the displayed figure. The calculation gives 430 for the week.

**Change one input** · The editor uses the payslip calculation and changes the display to 430.

**Comparison basis in the data** · bank deposit → gross less deductions. All other check inputs stay fixed.

**Revised reading** · The revised display now reports weekly net earnings under the exercise convention.

Trace `train-ticket-initial` (incomplete) → `train-ticket-revised` (complete).

## Two branches

**Does the figure of 12.50 match the chart's current rule?**

Two branches report 100 for ten hours and 300 for twenty hours in the same week. The chart calls for earnings divided by all hours. The editor averages the two branch rates.

| Competing reading | Initially | After the change |
|---|---|---|
| The editor has used the requested basis. | rejected | selected |
| The editor gives the branches equal weight. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | mean of branch rates | ratio of totals | fail → pass |
| Support | pay, hours, same week | pay, hours, same week | pass (unchanged) |

**Why these senses matter**

- Basis · [hourly aggregation](../../tables/entries/hourly-earnings.md) — The branch hours differ, so the two calculations diverge.
- Support · [rate period match](../../tables/entries/hourly-earnings.md) — The records align in time and unit.
- Context · [weighted mean](../../tables/entries/statistical-summary-interval.md) — The ratio of totals weights each branch rate by hours.

**Initial reading** · Use 400 divided by 30, about 13.33, for the original caption.

**Change one input** · The editor changes the caption to the unweighted mean of the two branch rates.

**Basis in the caption** · ratio of totals → mean of branch rates. All other check inputs stay fixed.

**Revised reading** · The existing 12.50 fits the revised caption. It still differs from the combined rate per hour.

Trace `two-branches-initial` (incomplete) → `two-branches-revised` (complete).

## Museum pay

**Can the museum report a ten percent median hourly gap relative to A?**

The same-year medians are 20 for A and 18 for B in the same hourly series. The calculation divides the difference by 20. The release requires the group labels, period and an hourly basis.

| Competing reading | Initially | After the change |
|---|---|---|
| The release can describe B as ten percent below A. | selected | rejected |
| The percentage might use B as the base. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | A base | A base | pass → fail |
| Support | group labels, period, hourly series | group labels, period, hourly series | pass (unchanged) |

**Why these senses matter**

- Basis · [pay gap reference](../../tables/entries/pay-gap.md) — Two divided by twenty gives ten percent.
- Support · [pay comparison groups](../../tables/entries/pay-gap.md) — The comparison concerns the named groups in one period.
- Context · [median](../../tables/entries/statistical-summary-interval.md) — The reported figures are medians of hourly earnings.

**Initial reading** · Publish the descriptive comparison in the exercise. It gives no causal decomposition.

**Change one input** · The underlying calculation switches its denominator to 18 while the proposed caption stays the same.

**Comparison basis in the data** · A base → B base. All other check inputs stay fixed.

**Revised reading** · The new calculation is about 11.1 percent on a B base. Restore the A base or change the direction and caption.

Trace `museum-pay-initial` (complete) → `museum-pay-revised` (incomplete).

## Tail premium

**Can the analyst describe the upper tail of individual labor earnings?**

The brief requires worker-level earnings, individual weights and the same year. The report gives workplace revenue with year and workplace weights.

| Competing reading | Initially | After the change |
|---|---|---|
| The report supports a statement about the upper tail for workers. | rejected | rejected |
| It describes a distribution over workplaces. | selected | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | workplace revenue | worker earnings | fail → pass |
| Support | year, workplace weights | year, worker weights | fail (unchanged) |

**Why these senses matter**

- Basis · [labor](../../tables/entries/market-competition-production-labor-capital-finance.md) — The target is remuneration of individual labor.
- Support · [tail](../../tables/entries/distribution-shape-skewness-tail-outlier-extreme-value.md) — The upper tail depends on the population and its weights.
- Context · [pay comparison groups](../../tables/entries/pay-gap.md) — Group definitions must be fixed before comparing earnings distributions.

**Initial reading** · The report supplies neither the intended amount nor worker weights.

**Change one input** · The author links individual earnings for the year but retains the workplace weights.

**Comparison basis in the data** · workplace revenue → worker earnings. All other check inputs stay fixed.

**Revised reading** · The amount is now relevant. The requested worker distribution still needs its own weighting basis.

Trace `tail-premium-initial` (incomplete) → `tail-premium-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
