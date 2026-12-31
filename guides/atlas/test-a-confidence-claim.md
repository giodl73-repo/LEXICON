# What justifies this statement of confidence or logical force?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `test-a-confidence-claim`

**For whom** · A forecast reviewer distinguishing a strong belief from a logical guarantee.

Translate the assertion into the comparison it needs. Match the direction of that comparison to the supporting record and inspect the data for the reference counts, outcomes or counterexamples the assertion requires.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Direction | Comparison made | matches | Comparison needed | — |
| Warrant | Evidence on record | covers every item in | Evidence required for this reading | — |

**Where to stop** · A statistical comparison can assess calibration in the sample. Only an appropriate logical argument can establish a guarantee beyond the observed examples.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## First in class

**Can the reviewer document overestimation of the score?**

The candidate predicts 90 out of 100 and earns 80. The register contains both values on the same scale. A note also reports a correct prediction of first place.

| Competing reading | Initially | After the change |
|---|---|---|
| The score estimate exceeded the result. | selected | rejected |
| The size of the score difference may be unknown. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Direction | predicted versus actual score | predicted versus actual score | pass (unchanged) |
| Warrant | prediction, result, common scale | prediction, result, common scale | pass → fail |

**Why these senses matter**

- Direction · [absolute overestimation](../../tables/entries/overconfidence.md) — The claim concerns the level of performance.
- Warrant · [confidence benchmark](../../tables/entries/overconfidence.md) — The reported values can be compared directly.
- Context · [score](../../tables/entries/evaluation-measure-scale-criterion.md) — The points refer to the same assessment score.

**Initial reading** · Record a ten-point overestimate for this attempt. The rank prediction was accurate.

**Change one input** · The marking office reports that 80 is a raw score on a different scale. The conversion is missing.

**Evidence on record** · prediction, result, common scale → prediction, result. All other check inputs stay fixed.

**Revised reading** · A ten-point excess is no longer established. Obtain a common score scale before comparing the values.

Trace `first-in-class-initial` (complete) → `first-in-class-revised` (incomplete).

## Fourteen showers

**Is the plotted point at seven tenths supported?**

Twenty verified forecasts each say 70 percent. The chart reports fourteen observed showers and uses the event rate among those forecasts. The audit requires the forecast level, verified total and event count.

| Competing reading | Initially | After the change |
|---|---|---|
| The plotted comparison is supported. | selected | rejected |
| The axes may have been filled from forecast counts alone. | rejected | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Direction | outcomes within forecast bin | outcomes within forecast bin | pass → fail |
| Warrant | probability, verified total, event count | probability, verified total, event count | pass (unchanged) |

**Why these senses matter**

- Direction · [observed bin frequency](../../tables/entries/reliability-diagram.md) — The denominator is the group receiving this probability.
- Warrant · [bin support](../../tables/entries/reliability-diagram.md) — Fourteen divided by twenty is seven tenths.
- Context · [event probability](../../tables/entries/probability-risk-uncertainty.md) — The forecast concerns the same event defined by the verification record.

**Initial reading** · The point lies on the calibration line for this sample.

**Change one input** · The query groups by days with showers and asks what share received the forecast. The displayed counts coincide by chance.

**Comparison made** · outcomes within forecast bin → forecasts within event days. All other check inputs stay fixed.

**Revised reading** · The conditioning direction is reversed. Rebuild the point from all verified forecasts in the bin.

Trace `fourteen-showers-initial` (complete) → `fourteen-showers-revised` (incomplete).

## Starred envelope

**Does the student's calculation answer the question about a starred envelope?**

A class finds eight starred priority and eighteen starred ordinary envelopes. There are ten priority envelopes in all. The student divides eight by ten when asked for the priority share among starred envelopes.

| Competing reading | Initially | After the change |
|---|---|---|
| The calculation answers the stated question. | rejected | selected |
| The calculation reverses the conditioning. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Direction | stars among priority | priority among stars | fail → pass |
| Warrant | priority stars, ordinary stars | priority stars, ordinary stars | pass (unchanged) |

**Why these senses matter**

- Direction · [updated proportion](../../tables/entries/base-rate-neglect.md) — The question restricts the group to starred envelopes.
- Warrant · [cue diagnosticity](../../tables/entries/base-rate-neglect.md) — The table supplies both counts needed for the denominator.
- Context · [conditional probability](../../tables/entries/probability-risk-uncertainty.md) — The order of target and condition changes the probability.

**Initial reading** · Eight tenths answers the reverse question. This alone cannot explain the student's reasoning.

**Change one input** · The student revises the calculation to eight divided by the sum of eight and eighteen.

**Comparison made** · stars among priority → priority among stars. All other check inputs stay fixed.

**Revised reading** · The calculation now gives eight out of twenty-six. Assess the student's use of background frequency separately.

Trace `starred-envelope-initial` (incomplete) → `starred-envelope-revised` (complete).

## Ticket only

**Does the rule make a ticket sufficient for entry?**

The charter grants entry exactly when a ticket and reservation are both present. The editor cites the rule that entry implies a ticket. The checklist requires an operative rule and a check of possible counterexamples.

| Competing reading | Initially | After the change |
|---|---|---|
| The cited implication supports the editor's current claim. | rejected | selected |
| The citation points in the opposite direction to the claim. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Direction | entry implies ticket | ticket implies entry | fail → pass |
| Warrant | operative rule, counterexample checked | operative rule, counterexample checked | pass (unchanged) |

**Why these senses matter**

- Direction · [implication direction](../../tables/entries/necessary-sufficient-condition.md) — The cited implication runs toward the prerequisite.
- Warrant · [implication countermodel](../../tables/entries/necessary-sufficient-condition.md) — A possible ticket holder without a reservation defeats the proposed converse.
- Context · [counterinstance](../../tables/entries/counterexamples-defeaters.md) — The missing reservation supplies a counterinstance.

**Initial reading** · A ticket is necessary. A ticket alone leaves entry open.

**Change one input** · The editor narrows the assertion to a ticket being required for entry and retains the same charter.

**Comparison needed** · ticket implies entry → entry implies ticket. All other check inputs stay fixed.

**Revised reading** · The citation now supports the revised claim of necessity. The guarantee remains false.

Trace `ticket-only-initial` (incomplete) → `ticket-only-revised` (complete).

## Contradictory forecast

**Does the record support a charge of inconsistent forecasts?**

The audit requires a prediction of an event and a prediction denying the event for the same place, period and conditions. One note predicts a closure and another denies a closure. Both notes name East Pier and Monday. The assumptions page is lost.

| Competing reading | Initially | After the change |
|---|---|---|
| The forecasts contradict each other. | unresolved | selected |
| The two forecasts may have different conditions. | retained-option | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Direction | closure and denial | closure and denial | pass (unchanged) |
| Warrant | place, period | place, period, conditions | fail → pass |

**Why these senses matter**

- Direction · [prediction](../../tables/entries/prediction-forecast-conditional-projection-backtest-skill.md) — The predictions take opposite positions on the event.
- Warrant · [contradiction](../../tables/entries/consistency-contradiction-satisfiability-completeness.md) — Contradiction requires that they concern the same circumstances.
- Context · [implication countermodel](../../tables/entries/necessary-sufficient-condition.md) — Two statements under different assumptions could both hold.

**Initial reading** · Reserve judgment because the missing conditions matter.

**Change one input** · The assumptions page shows both are unconditional claims about the same pier on the same Monday.

**Evidence on record** · place, period → place, period, conditions. All other check inputs stay fixed.

**Revised reading** · The two claims cannot both hold as stated. Their inconsistency does not tell us which forecast is accurate.

Trace `contradictory-forecast-initial` (incomplete) → `contradictory-forecast-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
