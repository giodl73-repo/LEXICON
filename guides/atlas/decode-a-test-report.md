# What mistake is this test designed to control?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `decode-a-test-report`

**For whom** · A researcher reading an error label or statistical claim before acting on it.

Write down which proposition or family is being tested and under what condition the probability is defined. Check the decision or adjustment against that target.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Reference | Condition or comparison set used | matches | Condition required by the interpretation | — |
| Action | Reported action or rule | matches | Action required for the stated label | — |

**Where to stop** · The evidence rarely reveals whether an individual rejection is mistaken. A reported procedure can control a rate across repetitions without identifying any particular error.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Is this recorded button press a false alarm?](#binary-label)

## Simulation alarm

**Is the simulated alarm a Type I error?**

The simulation enforces no effect. The null states no effect. The recorded test rejects that null.

| Competing reading | Initially | After the change |
|---|---|---|
| This run illustrates a Type I error. | selected | rejected |
| This run is a correct non-rejection. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Reference | true null | true null | pass (unchanged) |
| Action | reject | reject | pass → fail |

**Why these senses matter**

- Reference · [null state](../../tables/entries/test-error-direction.md) — The simulation fixes the truth of the null independently of the sample.
- Action · [rejection decision](../../tables/entries/test-error-direction.md) — False rejection is the action that defines Type I here.
- Context · [positive class convention](../../tables/entries/classification-threshold.md) — An alarm is defined as rejecting the no-effect null.

**Initial reading** · The test invented evidence of an effect in a no-effect run.

**Change one input** · The corrected threshold puts the same statistic outside the rejection region.

**Reported action or rule** · reject → fail to reject. All other check inputs stay fixed.

**Revised reading** · The null is still true. This action is now a correct non-rejection.

Trace `simulation-alarm-initial` (complete) → `simulation-alarm-revised` (incomplete).

## Upper tail

**Does the caption correctly describe the 0.03 calculation?**

The statistic was compared with 1,000 equally likely null outcomes. Thirty reach or exceed the observed value. The caption calls 0.03 a probability of the null given the sample.

| Competing reading | Initially | After the change |
|---|---|---|
| The caption correctly names the calculation. | rejected | selected |
| The caption reverses the conditioning. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Reference | given sample | given null model | fail → pass |
| Action | upper tail including ties | upper tail including ties | pass (unchanged) |

**Why these senses matter**

- Reference · [null reference model](../../tables/entries/p-value-interpretation.md) — The reference outcomes were generated with the null in force.
- Action · [extremeness rule](../../tables/entries/p-value-interpretation.md) — The table counts results at least as large as the observed one.
- Context · [conditional probability](../../tables/entries/probability-risk-uncertainty.md) — A conditional probability fixes a particular source of information.

**Initial reading** · The tail count is clear. The caption assigns it to the wrong conditional probability.

**Change one input** · The caption now says the upper tail has probability 0.03 under the stated null model.

**Condition or comparison set used** · given sample → given null model. All other check inputs stay fixed.

**Revised reading** · The label matches the calculation, leaving the probability of the null itself unspecified.

Trace `upper-tail-initial` (incomplete) → `upper-tail-revised` (complete).

## Twenty plots

**Did the report apply the promised Bonferroni rule to the full family?**

The plan covers twenty comparisons at family level 0.05. The analyst gives 0.0025 as the per-test cutoff. The analysis log hides which comparisons entered the family.

| Competing reading | Initially | After the change |
|---|---|---|
| The report implements the full plan. | unresolved | selected |
| It narrows the family after seeing results. | unresolved | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Reference | **unknown** | twenty planned | unresolved → pass |
| Action | cutoff 0.0025 | cutoff 0.0025 | pass (unchanged) |

**Why these senses matter**

- Reference · [test family](../../tables/entries/multiple-testing.md) — The family definition must cover every comparison in the plan.
- Action · [adjustment choice](../../tables/entries/multiple-testing.md) — This cutoff divides the family budget by twenty.
- Context · [mathematical set](../../tables/entries/mathematical-set-collection-membership-relation-function-structure.md) — The membership of the set matters independently of the printed number.

**Initial reading** · The arithmetic checks out. Membership remains unverified.

**Change one input** · The complete audit trail includes every planned comparison under the same rule.

**Condition or comparison set used** · **unknown** → twenty planned. All other check inputs stay fixed.

**Revised reading** · The report now documents the promised correction for all twenty tests.

Trace `twenty-plots-initial` (incomplete) → `twenty-plots-revised` (complete).

## Binary label

**Is this recorded button press a false alarm?**

A listener pressed the signal button on a trial coded silent. The detection sheet defines the button as a positive response.

| Competing reading | Initially | After the change |
|---|---|---|
| The press is a false alarm. | selected | rejected |
| The press is a hit. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Reference | signal absent | signal absent | pass → fail |
| Action | signal reported | signal reported | pass (unchanged) |

**Why these senses matter**

- Reference · [positive class convention](../../tables/entries/classification-threshold.md) — The signal convention must be reconciled with the actual trial.
- Action · [observer false alarm](../../tables/entries/signal-detection.md) — A false alarm requires a positive report in the absence of a signal.
- Context · [type one error](../../tables/entries/test-error-direction.md) — A testing analogy works when a button press corresponds to rejecting a no-signal claim.

**Initial reading** · The report and silent trial together meet the false-alarm definition.

**Change one input** · The playback register corrects the trial code and confirms that a tone played.

**Condition or comparison set used** · signal absent → signal present. All other check inputs stay fixed.

**Revised reading** · The same press now counts as a hit.

Trace `binary-label-initial` (complete) → `binary-label-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
