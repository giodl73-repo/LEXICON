# What does a missed signal tell us about attention?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `what-was-noticed`

**For whom** · A student analyzing a small demonstration of attention.

Identify the task that was active at the critical moment. Check the record for conditions that make the proposed explanation unavailable, including missing stimuli, nonoverlapping demands or a change in the response rule.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Task | Task in progress | matches | Task required by the interpretation | — |
| Exclusions | Features of this trial | shares nothing with | Conditions excluding the proposed reading | — |

**Where to stop** · A single miss has several explanations. Use a suitable comparison before attributing a difference in performance to an attentional mechanism.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Blue bells

**Can the teacher use this miss as an example of overlooking a competing signal?**

The observer counted blue flashes while a bell was supposed to sound. The exercise excludes trials with an absent bell. The audio report confirms the signal was played.

| Competing reading | Initially | After the change |
|---|---|---|
| The trial is eligible for the competing-signal discussion. | selected | rejected |
| The bell may never have been presented. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Task | count blue flashes | count blue flashes | pass (unchanged) |
| Exclusions | bell present | bell absent | pass → fail |

**Why these senses matter**

- Task · [attended feature](../../tables/entries/selective-attention.md) — The instruction prioritizes a visual feature.
- Exclusions · [competing input](../../tables/entries/selective-attention.md) — A competing sound has to be available.
- Context · [signal present trial](../../tables/entries/signal-detection.md) — A miss requires a signal-present trial.

**Initial reading** · The trial is eligible. A single miss cannot establish how attention was allocated.

**Change one input** · The playback log shows the bell channel was silent during this trial.

**Features of this trial** · bell present → bell absent. All other check inputs stay fixed.

**Revised reading** · Exclude this trial. No missed bell can be inferred from an absent signal.

Trace `blue-bells-initial` (complete) → `blue-bells-revised` (incomplete).

## Missing lamp

**Does the observer's answer qualify as a missed scene change?**

A viewer asked to report changes answers none. The designer intended to remove a lamp, but the playback sheet lists identical frames before and after the cut.

| Competing reading | Initially | After the change |
|---|---|---|
| The viewer missed a change. | rejected | selected |
| The display never changed. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Task | report changes | report changes | pass (unchanged) |
| Exclusions | identical frames | identical frames, second frame missing | fail → pass |

**Why these senses matter**

- Task · [change report](../../tables/entries/change-blindness.md) — A negative report occurred under a change task.
- Exclusions · [change verification](../../tables/entries/change-blindness.md) — The display record must support a real alteration.
- Context · [stimulus](../../tables/entries/perception-sensation-appearance-illusion-hallucination.md) — The frames actually shown are the relevant stimuli.

**Initial reading** · Set the trial aside. The planned edit alone cannot justify a miss.

**Change one input** · A recording of the display confirms a version without the lamp in the second view. The sheet named the wrong file.

**Features of this trial** · identical frames → lamp removed. All other check inputs stay fixed.

**Revised reading** · Record a missed change in this trial. The response alone cannot establish the mechanism.

Trace `missing-lamp-initial` (incomplete) → `missing-lamp-revised` (complete).

## Tone and dot

**Is this run suitable for estimating the cost of concurrent demands?**

The run assigns dot tracking and tone counting with matched single-task baselines. The log shows the tones started only after tracking ended. The rule excludes disjoint intervals.

| Competing reading | Initially | After the change |
|---|---|---|
| The run is a concurrent comparison. | rejected | selected |
| The tasks took place in succession. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Task | tracking and counting | tracking and counting | pass (unchanged) |
| Exclusions | disjoint intervals | disjoint intervals, missing baseline | fail → pass |

**Why these senses matter**

- Task · [component task](../../tables/entries/divided-attention.md) — Both intended activities occur in the session.
- Exclusions · [demand overlap](../../tables/entries/divided-attention.md) — The timing rules out the proposed concurrent comparison.
- Context · [comparison condition](../../tables/entries/experimental-comparison.md) — The single-task runs supply the reference conditions.

**Initial reading** · The same session can contain two separate tasks. Exclude the run from this analysis.

**Change one input** · A synchronized log puts the tone sequence inside the tracking interval, with the same matched baselines.

**Features of this trial** · disjoint intervals → overlapping intervals. All other check inputs stay fixed.

**Revised reading** · The run is eligible. Examine both scores before drawing conclusions about a cost.

Trace `tone-and-dot-initial` (incomplete) → `tone-and-dot-revised` (complete).

## Surprise report

**Does the slip establish an experienced feeling after the unexpected cue?**

The tutor accepts a direct report of felt surprise following a missed response. The session records a missed button press. The observer marked the feeling field as inferred from behavior.

| Competing reading | Initially | After the change |
|---|---|---|
| The learner reported feeling surprised. | rejected | selected |
| The observer inferred surprise from the error. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Task | missed response | missed response | pass (unchanged) |
| Exclusions | observer inference | observer inference, no self report | fail → pass |

**Why these senses matter**

- Task · [action error](../../tables/entries/human-action-error-and-recovery.md) — The unexpected cue was followed by an omitted response.
- Exclusions · [phenomenal feeling](../../tables/entries/appraisal-emotion-episode-phenomenal-feeling.md) — The evidence concerns what the learner experienced.
- Context · [change report](../../tables/entries/change-blindness.md) — A report of what was noticed would be a different report from a feeling.

**Initial reading** · The omission is documented. Leave the feeling unattributed.

**Change one input** · The original slip contains the learner's own description of feeling surprised immediately after the cue.

**Features of this trial** · observer inference → learner self report. All other check inputs stay fixed.

**Revised reading** · Report the experience as self-described. It cannot establish why the response was missed.

Trace `surprise-report-initial` (incomplete) → `surprise-report-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
