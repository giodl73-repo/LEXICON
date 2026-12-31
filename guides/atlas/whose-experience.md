# What can we infer about the person's experience from this report?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `whose-experience`

**For whom** · A facilitator interpreting reflections on a voluntary workshop.

Identify whose experience is at issue and the exact question asked. Compare the kind of report with the proposed interpretation. Look for the specific statement or action that distinguishes that interpretation from a rival.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Report | Kind of evidence | matches | Evidence required | — |
| Marker | Content of the account | includes | Feature distinguishing the reading | — |

**Where to stop** · Descriptions of a particular experience are local to the person, setting and time. They cannot establish a stable trait, an exclusive motive or a clinical assessment.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Photo sorting

**Does Mae report enjoying the sorting itself?**

Mae describes sorting photographs as satisfying and also mentions the certificate. The coding rule requires a first-person reason referring to the activity.

| Competing reading | Initially | After the change |
|---|---|---|
| Mae reports an intrinsic reason alongside an external goal. | selected | rejected |
| The satisfaction may concern the certificate alone. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Report | personal account | personal account | pass (unchanged) |
| Marker | enjoys sorting, certificate | enjoys sorting | pass → fail |

**Why these senses matter**

- Report · [activity enjoyment](../../tables/entries/intrinsic-extrinsic-motivation.md) — The account comes from the participant.
- Marker · [mixed motivation](../../tables/entries/intrinsic-extrinsic-motivation.md) — An additional goal does not cancel the report of enjoyment.
- Context · [motive](../../tables/entries/motive-desire-intention-rationale.md) — Both statements offer reasons for taking part.

**Initial reading** · Code enjoyment of sorting alongside the certificate goal.

**Change one input** · The complete sentence locates the satisfaction entirely in receiving the certificate. Mae gives no view on sorting.

**Content of the account** · enjoys sorting, certificate → certificate. All other check inputs stay fixed.

**Revised reading** · Record the certificate motive and leave interest in sorting open.

Trace `photo-sorting-initial` (complete) → `photo-sorting-revised` (incomplete).

## Five minutes

**Does the reflection state confidence in giving a short talk?**

The prompt asks what would happen if the speaker delivered a clear five-minute talk. The learner answers that the panel would understand. The code requires a judgment of personal ability.

| Competing reading | Initially | After the change |
|---|---|---|
| The learner expresses confidence in delivering the talk. | rejected | rejected |
| The answer concerns an expected effect on the panel. | selected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Report | outcome question | ability question | fail → pass |
| Marker | panel understands | can deliver in time | fail (unchanged) |

**Why these senses matter**

- Report · [efficacy task](../../tables/entries/self-efficacy.md) — The prompt supplies successful delivery as an assumption.
- Marker · [capability judgment](../../tables/entries/self-efficacy.md) — The answer predicts a consequence for listeners.
- Context · [conditional projection](../../tables/entries/prediction-forecast-conditional-projection-backtest-skill.md) — The prediction is conditional on giving the talk.

**Initial reading** · Record an outcome expectation without inferring confidence in the action.

**Change one input** · The original form asks whether the learner can deliver in time. The recorded answer about the panel is unchanged.

**Kind of evidence** · outcome question → ability question. All other check inputs stay fixed.

**Revised reading** · The prompt now targets ability. The answer still leaves the capability judgment unanswered.

Trace `five-minutes-initial` (incomplete) → `five-minutes-revised` (incomplete).

## Difficult question

**Does the diary document a change in interpretation?**

The diarist describes a question first as criticism and then as a request for detail. The coding guide requires the writer's own description of a revised meaning.

| Competing reading | Initially | After the change |
|---|---|---|
| The entry reports reappraisal. | selected | rejected |
| The writer may only have hidden a reaction. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Report | first person description | first person description | pass (unchanged) |
| Marker | new meaning | new meaning | pass → fail |

**Why these senses matter**

- Report · [cognitive reappraisal](../../tables/entries/emotion-regulation.md) — The writer describes what the question meant to them.
- Marker · [regulation goal](../../tables/entries/emotion-regulation.md) — The reported change concerns interpretation.
- Context · [affective appraisal](../../tables/entries/appraisal-emotion-episode-phenomenal-feeling.md) — The event is appraised in two different ways.

**Initial reading** · Annotate reappraisal and keep the effect on felt worry open.

**Change one input** · The transcription is corrected. The writer still heard criticism and describes holding back a frown.

**Content of the account** · new meaning → expression hidden. All other check inputs stay fixed.

**Revised reading** · Record management of expression. The entry now supplies no change of interpretation.

Trace `difficult-question-initial` (complete) → `difficult-question-revised` (incomplete).

## One good evening

**Does the journal support a claim about well-being throughout the month?**

The reading exercise requires a monthly reflection covering everyday functioning and felt well-being. The author describes feeling at ease during a single concert and discusses no other day.

| Competing reading | Initially | After the change |
|---|---|---|
| The entry supports a month-long assessment. | rejected | rejected |
| It describes one pleasant episode. | selected | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Report | one evening | monthly reflection | fail → pass |
| Marker | feeling at ease | monthly well-being and functioning | fail (unchanged) |

**Why these senses matter**

- Report · [emotion episode](../../tables/entries/appraisal-emotion-episode-phenomenal-feeling.md) — The observation has the time span of a particular episode.
- Marker · [health related well being](../../tables/entries/health-disease-disorder-condition-well-being.md) — A broader assessment would need the author's account across ordinary activities.
- Context · [regulation outcome](../../tables/entries/emotion-regulation.md) — Evidence of one reported feeling has a narrower scope than a sustained outcome.

**Initial reading** · Keep the concert report at the level of one episode.

**Change one input** · The complete page is a monthly reflection but records only concert memories and omits everyday functioning.

**Kind of evidence** · one evening → monthly reflection. All other check inputs stay fixed.

**Revised reading** · The date range now fits. The broader claim still exceeds what the reflection covers.

Trace `one-good-evening-initial` (incomplete) → `one-good-evening-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
