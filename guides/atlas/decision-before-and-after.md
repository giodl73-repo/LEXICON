# Which difference could explain the changed judgment?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `decision-before-and-after`

**For whom** · A seminar leader comparing two versions of a decision exercise.

Identify the feature that changed and the judgment being compared. Verify the contrast, then check for differences in relevant facts, opportunities or incentives that would supply a rival explanation.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Contrast | Difference recorded | matches | Difference under study | — |
| Rivals | Other differences present | shares nothing with | Differences invalidating this comparison | — |

**Where to stop** · A qualifying contrast makes an explanation worth testing. It does not establish which mental process an individual used.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Ten trees

**Is the park survey a usable comparison of retained and lost wording?**

Two matched groups evaluate a plan for ten trees. One sheet says eight remain and the other says two are lost. Both sheets carry the same cost and alternative.

| Competing reading | Initially | After the change |
|---|---|---|
| The versions isolate the intended wording contrast. | selected | rejected |
| The options may differ in their consequences. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Contrast | retained versus lost | retained versus lost | pass (unchanged) |
| Rivals | same total, same cost | different total, different cost | pass → fail |

**Why these senses matter**

- Contrast · [outcome frame](../../tables/entries/framing-effect.md) — The versions highlight opposite sides of the same total.
- Rivals · [extensionally equivalent choice](../../tables/entries/framing-effect.md) — Eight retained and two lost coincide on a base of ten.
- Context · [alternative](../../tables/entries/choice-alternative-selection.md) — The alternative offered to each group also needs to remain fixed.

**Initial reading** · The comparison is eligible. Response data would be needed to show an effect.

**Change one input** · The second print run describes losing two out of twelve.

**Other differences present** · same total, same cost → different total, same cost. All other check inputs stay fixed.

**Revised reading** · The second outcome leaves ten trees. The two sheets no longer present equivalent plans.

Trace `ten-trees-initial` (complete) → `ten-trees-revised` (incomplete).

## Delay posters

**Can the class compare estimates after making the same delays easier to recall?**

Two groups are meant to see the same trip record. One group gets a vivid reminder of three delays. A recall check shows easier retrieval in that group. Its sheet also records extra delayed trips.

| Competing reading | Initially | After the change |
|---|---|---|
| The exercise isolates a change in accessibility. | rejected | selected |
| The groups saw different event frequencies. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Contrast | easier recall | easier recall | pass (unchanged) |
| Rivals | extra events | extra events, different period | fail → pass |

**Why these senses matter**

- Contrast · [retrieval fluency](../../tables/entries/availability-heuristic.md) — The recall check documents a difference in ease.
- Rivals · [frequency benchmark](../../tables/entries/availability-heuristic.md) — The record must supply the same frequency to both groups.
- Context · [event probability](../../tables/entries/probability-risk-uncertainty.md) — The target judgment concerns the chance of a delayed trip.

**Initial reading** · The reported event difference compromises the comparison.

**Change one input** · An audit confirms the extra rows are repeats in the annotation file. The displayed trip records were identical.

**Other differences present** · extra events → same events. All other check inputs stay fixed.

**Revised reading** · The accessibility comparison is usable. Check the estimates to see whether judgments differed.

Trace `delay-posters-initial` (incomplete) → `delay-posters-revised` (complete).

## Poster prize

**Does the interview give a retrospective estimate of the same contest?**

The archived forecast gives a team a low chance in spring. After it wins, the judge describes near certainty. The interviewer labels that statement a forecast for next spring.

| Competing reading | Initially | After the change |
|---|---|---|
| The contrast is eligible for a hindsight comparison. | rejected | rejected |
| The interview contains a new forecast. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Contrast | new prediction | remembered prediction | fail → pass |
| Rivals | different contest | different contest, no earlier record | fail (unchanged) |

**Why these senses matter**

- Contrast · [reconstructed forecast](../../tables/entries/hindsight-bias.md) — A recollection of the prior judgment is needed.
- Rivals · [hindsight comparison](../../tables/entries/hindsight-bias.md) — The spring editions are distinct events.
- Context · [forecast](../../tables/entries/prediction-forecast-conditional-projection-backtest-skill.md) — The forecast is tied to the contest and date it concerns.

**Initial reading** · The reported comparison fails on both the task and the target event.

**Change one input** · The uncut interview asks for an earlier prediction, but about a separate autumn contest.

**Difference recorded** · new prediction → remembered prediction. All other check inputs stay fixed.

**Revised reading** · This is a recollection. It still cannot be compared with the archived spring forecast.

Trace `poster-prize-initial` (incomplete) → `poster-prize-revised` (incomplete).

## Switching credit

**Are the switching offers equivalent enough to compare their wording?**

The same switching allowance is described as a credit in one notice and a reduction of the bill in another. Both notices refer to the same nominal amount. Only the second supplier waives a transfer charge.

| Competing reading | Initially | After the change |
|---|---|---|
| The decision compares equivalent incentives. | rejected | selected |
| The costs of switching differ. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Contrast | credit versus reduction | credit versus reduction | pass (unchanged) |
| Rivals | different switching cost | different switching cost, different contract length | fail → pass |

**Why these senses matter**

- Contrast · [incentive](../../tables/entries/incentive-alignment-externality-moral-hazard-adverse-selection.md) — The two descriptions concern the same promised incentive.
- Rivals · [switching cost](../../tables/entries/path-dependence-lock-in-switching-cost-increasing-returns-critical-juncture-reactive-sequence.md) — Waiving a fee changes the cost of changing supplier.
- Context · [extensionally equivalent choice](../../tables/entries/framing-effect.md) — Equivalent language requires equivalent net outcomes for this comparison.

**Initial reading** · The decision also changes the amount the workshop would have to pay.

**Change one input** · The first agreement includes an identical waiver and both contracts have the same term.

**Other differences present** · different switching cost → same switching cost. All other check inputs stay fixed.

**Revised reading** · The incentive descriptions now form an eligible comparison. Evidence of a choice change and its cause is still needed.

Trace `switching-credit-initial` (incomplete) → `switching-credit-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
