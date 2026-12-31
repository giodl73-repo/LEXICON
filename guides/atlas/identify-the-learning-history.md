# Why did the response weaken?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `identify-the-learning-history`

**For whom** · A psychology student interpreting a change in behavior across trials.

Reconstruct which events were repeated and what each one predicted. Compare the later response under a diagnostic change or a matched control, keeping the recorded learning history distinct from the response itself.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| History | Training events recorded | covers every item in | History the explanation requires | — |
| Probe | Pattern on the comparison trial | matches | Pattern that supports the explanation | — |

**Where to stop** · A low response can arise from fatigue, changed context or prior learning. A single decline cannot identify the entire mechanism.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Chime return

**Did the drum restore orienting to the chime?**

Turning declined across repeated chimes. The listener turned to a drum and then received another chime after the same short interval. The final response line is missing.

| Competing reading | Initially | After the change |
|---|---|---|
| Turning to the original chime returned after the drum. | unresolved | selected |
| The listener turned only to the drum. | unresolved | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| History | repeated chimes, drum, chime again | repeated chimes, drum, chime again | pass (unchanged) |
| Probe | **unknown** | turn to final chime | unresolved → pass |

**Why these senses matter**

- History · [repeated stimulus](../../tables/entries/habituation.md) — Testing the original stimulus again is essential here.
- Probe · [dishabituation test](../../tables/entries/habituation.md) — The response to the intervening drum alone cannot demonstrate return.
- Context · [practice lag](../../tables/entries/distributed-practice.md) — Keep the presentation interval visible because a longer rest could also matter.

**Initial reading** · The sequence allows the test but the last observation is missing.

**Change one input** · The restored line records a turn to the last chime.

**Pattern on the comparison trial** · **unknown** → turn to final chime. All other check inputs stay fixed.

**Revised reading** · The pattern fits dishabituation. A matched no-drum trial would strengthen the inference.

Trace `chime-return-initial` (incomplete) → `chime-return-revised` (complete).

## Blue icon

**Does the test show renewal of the point expectation?**

A blue icon predicted points in A. In B it stopped predicting points and responding declined. Later tests in both rooms use the same delay and no new rewards. Expectations remain low in both rooms.

| Competing reading | Initially | After the change |
|---|---|---|
| The response returns outside the extinction room. | rejected | selected |
| Both rooms show the reduced response. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| History | cue with points, cue without points | cue with points, cue without points | pass (unchanged) |
| Probe | low in both | higher in A | fail → pass |

**Why these senses matter**

- History · [extinction history](../../tables/entries/extinction-renewal.md) — The sequence establishes acquisition and subsequent omission.
- Probe · [renewal probe](../../tables/entries/extinction-renewal.md) — A context difference is the diagnostic comparison.
- Context · [cue contingency](../../tables/entries/classical-conditioning.md) — The cue’s prior relation to points distinguishes this history from mere repetition.

**Initial reading** · The record shows reduced responding in both rooms.

**Change one input** · A corrected report separates the rooms and reveals higher expectation in A than B at the matched delay.

**Pattern on the comparison trial** · low in both → higher in A. All other check inputs stay fixed.

**Revised reading** · The contrast fits renewal. It leaves the precise learning mechanism open.

Trace `blue-icon-initial` (incomplete) → `blue-icon-revised` (complete).

## Star and bell

**Does this comparison support blocking of the bell?**

A star predicts a prize in one group and carries no advance information in another. Both then receive equal star and bell trials with prizes. The final comparison finds a smaller response to the bell alone in the first group.

| Competing reading | Initially | After the change |
|---|---|---|
| The response contrast supports blocking. | selected | rejected |
| The added cue shows equal learning across the histories. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| History | predictive star, uninformative control, equal compound | predictive star, uninformative control, equal compound | pass (unchanged) |
| Probe | weaker after prediction | weaker after prediction | pass → fail |

**Why these senses matter**

- History · [prior predictor](../../tables/entries/cue-blocking.md) — The difference before joint training supplies the intended contrast.
- Probe · [blocking comparison](../../tables/entries/cue-blocking.md) — The bell alone must elicit less following the established predictor.
- Context · [shared empirical fit](../../tables/entries/empirical-underdetermination.md) — Prediction-error and attention accounts can share the same observed pattern.

**Initial reading** · The isolated test supports blocking while leaving the explanation open.

**Change one input** · A replicated comparison with the same histories shows equal bell responses.

**Pattern on the comparison trial** · weaker after prediction → equal responses. All other check inputs stay fixed.

**Revised reading** · The replication lacks the contrast. The original observation remains a separate result.

Trace `star-and-bell-initial` (complete) → `star-and-bell-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
