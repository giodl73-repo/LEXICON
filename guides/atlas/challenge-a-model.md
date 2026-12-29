# Does the observation challenge this model?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `challenge-a-model`

**For whom** · A reader deciding how much weight to put on a surprising result.

Name the quantity or proposition predicted. Check that the observation refers to that target. List the outcomes the model admits under its stated assumptions, then locate the observation in that list. For probabilistic models use a predeclared diagnostic region.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Target | Target tested by the observation | matches | Target of the prediction | — |
| Fit | Outcomes inside the declared check | includes | Observed category | — |

**Where to stop** · A result outside a diagnostic region triggers investigation. Only a strict prediction with all its premises established can support a deductive refutation.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## One panel

**Did the new panel miss its individual prediction interval?**

A report lists a width of 55 against individual limits of 40 and 60. The worksheet labels the width as a batch average. The inspector remembers measuring a single panel.

| Competing reading | Initially | After the change |
|---|---|---|
| The recorded value lies inside the intended individual interval. | unresolved | selected |
| The worksheet may describe a different target. | retained-option | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Target | batch mean | individual panel | fail → pass |
| Fit | inside | inside | pass (unchanged) |

**Why these senses matter**

- Target · [individual response interval](../../tables/entries/prediction-interval.md) — The individual interval includes panel-to-panel variation.
- Fit · [predictive miss](../../tables/entries/prediction-interval.md) — The numeric value is between the individual bounds.
- Context · [confidence interval](../../tables/entries/statistical-summary-interval.md) — An interval for a mean does a different job from the individual prediction limits.

**Initial reading** · The arithmetic works, but the worksheet label prevents interpreting the comparison as an individual prediction check.

**Change one input** · The original slip identifies a single panel. The average label was copied from the previous job.

**Target tested by the observation** · batch mean → individual panel. All other check inputs stay fixed.

**Revised reading** · The observed panel falls inside the interval. A series of future panels would be needed to assess coverage.

Trace `one-panel-initial` (incomplete) → `one-panel-revised` (complete).

## Ordered errors

**Does the residual sequence trigger the mill's run-order review?**

The mill flags any run of six same-sign residuals in production order. The file initially shows a longest run of three. The diagnostic allows any sequence with a longest run below six.

| Competing reading | Initially | After the change |
|---|---|---|
| This sequence clears the local run check. | selected | rejected |
| An extended run should prompt investigation. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Target | production order | production order | pass (unchanged) |
| Fit | below six | below six | pass → fail |

**Why these senses matter**

- Target · [residual sequence](../../tables/entries/residual-structure.md) — The protocol follows physical acquisition order.
- Fit · [residual definition](../../tables/entries/residual-structure.md) — The sign convention is observed minus fitted throughout.
- Context · [model](../../tables/entries/model-representation-simulation.md) — The residuals are relative to the specified fitted model.

**Initial reading** · A longest run of three stays inside the mill's rule. Other kinds of dependence could remain.

**Change one input** · The auditor restores a missing page between the recorded batches. It extends a positive run to seven.

**Observed category** · below six → six or more. All other check inputs stay fixed.

**Revised reading** · The amended series triggers review. Inspect process history and model form before attributing the run to a particular cause.

Trace `ordered-errors-initial` (complete) → `ordered-errors-revised` (incomplete).

## Missing chime

**Does the audio record conflict with the two-chime prediction for this hour?**

The model predicts two chimes in a full hour. The recording contains one. Its end marker is unavailable, so the observer cannot yet determine whether it covers the full hour.

| Competing reading | Initially | After the change |
|---|---|---|
| The clock model has been disproved. | unresolved | rejected |
| The recording may capture only part of the test interval. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Target | **unknown** | full hour | unresolved → fail |
| Fit | two chimes | one chime | fail (unchanged) |

**Why these senses matter**

- Target · [auxiliary premise](../../tables/entries/auxiliary-hypothesis.md) — Identifying the observed interval tests a premise of the comparison.
- Fit · [joint consequence](../../tables/entries/auxiliary-hypothesis.md) — The joint prediction admits two chimes only.
- Context · [undercutting defeater](../../tables/entries/counterexamples-defeaters.md) — Incomplete coverage would undermine the inference from the recording to the mechanism.

**Initial reading** · One recorded chime conflicts numerically with two. The missing endpoint leaves the intended test uncertain.

**Change one input** · The recovered header shows the file ended after forty minutes.

**Target tested by the observation** · **unknown** → partial hour. All other check inputs stay fixed.

**Revised reading** · This record covers a different interval. A second chime could lie outside the file. Obtain the full recording before testing the model.

Trace `missing-chime-initial` (incomplete) → `missing-chime-revised` (incomplete).

## School stop

**Does the Saturday observation rule out the weekday-only route?**

Two route plans predict the same noon arrival at the terminal. At the school on Saturday, the weekday-only plan permits a pass without stopping. The other plan requires a stop. The observer initially records a pass.

| Competing reading | Initially | After the change |
|---|---|---|
| The weekday-only plan remains compatible with this observation. | selected | rejected |
| The compulsory Saturday stop plan fits this observation. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Target | Saturday school visit | Saturday school visit | pass (unchanged) |
| Fit | pass | pass | pass → fail |

**Why these senses matter**

- Target · [discriminating prediction](../../tables/entries/empirical-underdetermination.md) — The rival routes disagree only at this stop and time.
- Fit · [candidate account](../../tables/entries/empirical-underdetermination.md) — The first account specifically rules out a Saturday stop at the school.
- Context · [abduction](../../tables/entries/inference-deduction-induction-abduction-analogy.md) — Compatibility with one observation can narrow the field of explanations.

**Initial reading** · The recorded pass favors the first plan over this particular rival. It cannot establish the entire route.

**Change one input** · A continuous recording shows the bus stopped just beyond the shelter. The observer corrects the category.

**Observed category** · pass → stop. All other check inputs stay fixed.

**Revised reading** · The stop conflicts with the first plan and fits the second. Check the effective schedule date before generalizing.

Trace `school-stop-initial` (complete) → `school-stop-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
