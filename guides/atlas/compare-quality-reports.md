# Would the ranking survive a common reporting rule?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `compare-quality-reports`

**For whom** · A service board comparing two organizations with different reporting practices.

Rebuild each score from its eligible group, component definitions and reference population. Vary the contested choice while holding the underlying reports fixed. Distinguish a change in score from a change in the service.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Rule | Rule applied in the second report | matches | Rule fixed by the comparison | — |
| Detail | Available parts of the calculation | covers every item in | Parts needed to interpret the comparison | — |

**Where to stop** · A shared calculation rule supports the named comparison. It does not by itself identify a better provider or establish the fairness of the rule.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Excused records

**Can the sites compare scores under the unmet-cases-only rule?**

Site A removes an exception only after checking for a success. Site B removes all exception flags first. Both retain the original eligibility, success and reason fields.

| Competing reading | Initially | After the change |
|---|---|---|
| The sites already use a comparable scoring rule. | rejected | selected |
| A successful case with a reason flag could disappear from site B. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Rule | remove flags first | unmet cases only | fail → pass |
| Detail | eligibility, success, reason | eligibility, success, reason | pass (unchanged) |

**Why these senses matter**

- Rule · [denominator exception](../../tables/entries/quality-measure-denominator.md) — The order determines whether a success remains in scope.
- Detail · [performance numerator](../../tables/entries/quality-measure-denominator.md) — These fields permit a reconstruction of the decision.
- Context · [exception](../../tables/entries/policy-rule-constraint-decision-exception.md) — The allowance is conditional on the record's status under the rule.

**Initial reading** · The first-pass removal can alter both the numerator and denominator.

**Change one input** · Site B reruns the retained records with site A's exception order.

**Rule applied in the second report** · remove flags first → unmet cases only. All other check inputs stay fixed.

**Revised reading** · The two scores can now be compared on the specified denominator rule.

Trace `excused-records-initial` (incomplete) → `excused-records-revised` (complete).

## Entry model

**Can the outcome team reproduce the adjusted comparison using its admission model?**

Both reports cite admission model M. Site A supplies baseline variables and expected totals. Site B supplies expected totals but omits the timing of its predictor measurements.

| Competing reading | Initially | After the change |
|---|---|---|
| The submitted records support the specified baseline comparison. | unresolved | selected |
| The timing of the predictors remains uncertain. | retained-option | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Rule | model m | model m | pass (unchanged) |
| Detail | expected totals | expected totals, entry timing | fail → pass |

**Why these senses matter**

- Rule · [risk adjusted comparison](../../tables/entries/case-mix-adjustment.md) — The selected model must be common to both sites.
- Detail · [baseline risk variable](../../tables/entries/case-mix-adjustment.md) — The same formula can use variables measured at different stages.
- Context · [model](../../tables/entries/model-representation-simulation.md) — Expected counts depend on the model and its actual inputs.

**Initial reading** · The model label matches. The team cannot yet verify that site B supplied baseline values.

**Change one input** · A time-stamped input file confirms entry values for every predictor and allows the team to reproduce the totals.

**Available parts of the calculation** · expected totals → expected totals, entry timing. All other check inputs stay fixed.

**Revised reading** · The specified baseline calculation is now reproducible. The model's adequacy still needs separate evaluation.

Trace `entry-model-initial` (incomplete) → `entry-model-revised` (complete).

## Balanced card

**Do the two overall scores implement the same equal-weight comparison?**

Both sites report two components on the same scale with identical missing-item rules. The first summary describes both as equally weighted. Each site supplies its component values.

| Competing reading | Initially | After the change |
|---|---|---|
| The reported composites can be compared under equal weights. | selected | rejected |
| A site-specific weighting could change the ordering. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Rule | equal weights | equal weights | pass → fail |
| Detail | first item, second item | first item, second item | pass (unchanged) |

**Why these senses matter**

- Rule · [component weight](../../tables/entries/composite-care-measure.md) — The comparison fixes the relative contribution of the two components.
- Detail · [quality component](../../tables/entries/composite-care-measure.md) — Both components are present on both scorecards.
- Context · [weighted mean](../../tables/entries/statistical-summary-interval.md) — Weights determine how component values contribute to the reported mean.

**Initial reading** · Both scores appear comparable under the stated equal-weight rule.

**Change one input** · The second site's workbook gives the first item twice the weight of the second.

**Rule applied in the second report** · equal weights → two to one. All other check inputs stay fixed.

**Revised reading** · Recalculate that composite from its published components before ranking. The individual values are still usable.

Trace `balanced-card-initial` (complete) → `balanced-card-revised` (incomplete).

## Neighborhood gap

**Can the two reports establish whether the point gap narrowed?**

The first year lists both neighborhoods' coverage percentages. The second summary gives a relative ratio and the larger neighborhood's enrollment count only. The review requires comparable point gaps.

| Competing reading | Initially | After the change |
|---|---|---|
| The summary establishes a change in the point gap. | rejected | rejected |
| The ratio and enrollment count are insufficient to reconstruct the rates. | selected | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Rule | ratio | point difference | fail → pass |
| Detail | first pair | first pair, second pair | fail (unchanged) |

**Why these senses matter**

- Rule · [absolute coverage gap](../../tables/entries/service-coverage-gap.md) — The trend question concerns an absolute gap.
- Detail · [coverage groups](../../tables/entries/service-coverage-gap.md) — Two sets of group rates are needed for the requested independent check.
- Context · [stratum contrast](../../tables/entries/stratification-aggregation.md) — Each contrast needs values for both groups under stable definitions.

**Initial reading** · The second summary uses the wrong scale and omits the group rates.

**Change one input** · A correction publishes the second-year point difference but still withholds the two underlying rates.

**Rule applied in the second report** · ratio → point difference. All other check inputs stay fixed.

**Revised reading** · The headline now uses the requested scale. The independent reconstruction still needs both rates.

Trace `neighborhood-gap-initial` (incomplete) → `neighborhood-gap-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
