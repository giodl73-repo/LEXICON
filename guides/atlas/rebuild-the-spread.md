# What does this report mean by variation?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `rebuild-the-spread`

**For whom** · An analyst trying to reproduce a spread comparison from a few original values.

Name the quantity being estimated. Rebuild the deviations from the stated center and check the grouping, divisor or scaling rule. Use a tiny sample whose answer differs under rival conventions.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Target | Quantity the calculation addresses | matches | Quantity requested | — |
| Ingredients | Operations documented | covers every item in | Steps needed under that convention | — |

**Where to stop** · A correctly reproduced summary does not establish that the sample represents a population or that a group variable causes the differences.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Does the region’s average give each pupil equal weight?](#district-average)

## Three timings

**Does the worksheet compute the requested sample variance?**

The analyst treats 2, 4 and 6 seconds as independent draws from one process. The goal is the usual unbiased estimate of its variance. The worksheet centers on 4, sums the squared distances to 8 and divides by 3.

| Competing reading | Initially | After the change |
|---|---|---|
| The worksheet implements the requested estimator. | rejected | selected |
| It computes the finite-list description. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Target | population variance | population variance | pass (unchanged) |
| Ingredients | fitted mean, squares, divide by three | fitted mean, squares, divide by two | fail → pass |

**Why these senses matter**

- Target · [variance estimand](../../tables/entries/variance-divisor.md) — The question concerns the generating process.
- Ingredients · [degrees of freedom](../../tables/entries/variance-divisor.md) — Fitting one mean leaves two independent choices of deviation in this list.
- Context · [variance](../../tables/entries/statistical-summary-interval.md) — Variance uses squared seconds. The denominator decides which variance is reported.

**Initial reading** · Eight thirds describes the three observations. It misses the requested correction.

**Change one input** · The worksheet uses the two residual degrees of freedom and reports four squared seconds.

**Operations documented** · fitted mean, squares, divide by three → fitted mean, squares, divide by two. All other check inputs stay fixed.

**Revised reading** · The corrected value matches the specified estimator.

Trace `three-timings-initial` (incomplete) → `three-timings-revised` (complete).

## Resistant report

**Did the sensor report print the raw MAD?**

The analyst asks for the middle absolute distance from the median. The instrument finds a middle distance of one and prints 1.4826.

| Competing reading | Initially | After the change |
|---|---|---|
| The output uses the raw convention. | rejected | selected |
| It applies a normal-reference adjustment. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Target | middle absolute distance | middle absolute distance | pass (unchanged) |
| Ingredients | median distances, normal scaling | median distances, unit multiplier | fail → pass |

**Why these senses matter**

- Target · [distance median](../../tables/entries/median-absolute-deviation.md) — Both procedures start from the same resistant quantity.
- Ingredients · [mad multiplier](../../tables/entries/median-absolute-deviation.md) — Reporting the raw value requires a multiplier of one.
- Context · [extreme value](../../tables/entries/distribution-shape-skewness-tail-outlier-extreme-value.md) — An extreme reading can remain in the data without determining the middle distance.

**Initial reading** · The reported number includes the adjustment.

**Change one input** · The export now sets the multiplier to one and returns one.

**Operations documented** · median distances, normal scaling → median distances, unit multiplier. All other check inputs stay fixed.

**Revised reading** · The output is the requested raw MAD for this list.

Trace `resistant-report-initial` (incomplete) → `resistant-report-revised` (complete).

## Color groups

**Does this comparison respect the three unordered paint colors?**

Drying time is measured for red, blue and green paints under one test. The report promises a comparison by category. It lists each group mean but lacks its calculation sheet.

| Competing reading | Initially | After the change |
|---|---|---|
| The comparison uses the correct between-group sum. | unresolved | selected |
| The calculation omits group sizes. | unresolved | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Target | unordered paint groups | unordered paint groups | pass (unchanged) |
| Ingredients | **unknown** | grand mean, squared differences, group sizes | unresolved → pass |

**Why these senses matter**

- Target · [nominal partition](../../tables/entries/group-variance-partition.md) — The analysis uses group membership without treating paint names as numbers.
- Ingredients · [between group squares](../../tables/entries/group-variance-partition.md) — Each group’s contribution needs its own number of readings.
- Context · [mixture weight](../../tables/entries/stratification-aggregation.md) — Unequal mixture weights change the contribution of the group means.

**Initial reading** · The grouping fits. The weighting cannot be checked yet.

**Change one input** · The sheet sums each squared gap from the grand mean multiplied by its group count.

**Operations documented** · **unknown** → grand mean, squared differences, group sizes. All other check inputs stay fixed.

**Revised reading** · The between term is built correctly. The within-group term is needed for a proportion.

Trace `color-groups-initial` (incomplete) → `color-groups-revised` (complete).

## District average

**Does the region’s average give each pupil equal weight?**

A district supplies each school’s mean on the same test and its pupil count. The regional summary averages school means equally despite unequal enrollments.

| Competing reading | Initially | After the change |
|---|---|---|
| The regional result weights each pupil equally. | rejected | selected |
| It gives each school equal weight. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Target | pupil mean | pupil mean | pass (unchanged) |
| Ingredients | school means, equal school weights | school means, enrollment weights | fail → pass |

**Why these senses matter**

- Target · [weighted mean](../../tables/entries/statistical-summary-interval.md) — The requested quantity averages across individual pupils in the district.
- Ingredients · [mixture weight](../../tables/entries/stratification-aggregation.md) — A school mean must contribute once for each pupil it represents.
- Context · [between group squares](../../tables/entries/group-variance-partition.md) — The between-group term also weights each mean by the group’s size.

**Initial reading** · A pupil at a small school receives more weight than one at a large school.

**Change one input** · The analyst multiplies each mean by its enrollment and divides the sum by total enrollment.

**Operations documented** · school means, equal school weights → school means, enrollment weights. All other check inputs stay fixed.

**Revised reading** · The weighted result now reconstructs the overall pupil mean under complete participation.

Trace `district-average-initial` (incomplete) → `district-average-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
