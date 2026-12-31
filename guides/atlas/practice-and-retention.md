# Does this comparison test the proposed practice strategy?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `practice-and-retention`

**For whom** · A tutor choosing what to infer from a practice log.

Identify the feature that varies between sessions. Match it to the strategy named in the claim. Count full days from the end of practice to the independent check and compare the delay with the study plan.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Contrast | Difference actually arranged | matches | Strategy contrast claimed | — |
| Delay | Days after final practice | is at least | Minimum delay in the plan | days |

**Where to stop** · A match makes the comparison relevant. Differences in total time, feedback and prior skill may still explain the results. The delays here are local design choices.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Visible key

**Can the tutor compare retrieval with rereading after a week?**

Both groups study symbols. One is meant to name them from memory and the other rereads. The first group's display shows the key alongside every symbol. Both sit a test seven days later.

| Competing reading | Initially | After the change |
|---|---|---|
| The study compares retrieval with rereading at one week. | rejected | selected |
| The display may have turned both sessions into rereading. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Contrast | two visible keys | retrieval versus rereading | fail → pass |
| Delay | 7 | 7 | pass (unchanged) |

**Why these senses matter**

- Contrast · [recall attempt](../../tables/entries/retrieval-practice.md) — The practice group needs a chance to respond without the answer.
- Delay · [retention check](../../tables/entries/retrieval-practice.md) — The independent check has the planned delay.
- Context · [memory](../../tables/entries/learning-memory-attention-reasoning-skill.md) — The task concerns access to earlier material from memory.

**Initial reading** · The timing works but the intended practice contrast is missing.

**Change one input** · A recording shows the visible-key screen belonged to the feedback phase after each answer attempt.

**Difference actually arranged** · two visible keys → retrieval versus rereading. All other check inputs stay fixed.

**Revised reading** · The recorded sequence supports the intended comparison. It supplies no result about which group learned more.

Trace `visible-key-initial` (incomplete) → `visible-key-revised` (complete).

## Two thursdays

**Does the log support the planned delayed spacing comparison?**

Two equal rounds were spread across days in one group and completed together in the other. Both finished Thursday. The plan calls for a check at least four days later. The log places it the following Tuesday.

| Competing reading | Initially | After the change |
|---|---|---|
| This is a delayed comparison of spacing. | selected | rejected |
| The test may have taken place too close to practice. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Contrast | spread versus massed | spread versus massed | pass (unchanged) |
| Delay | 5 | 4 | pass → fail |

**Why these senses matter**

- Contrast · [practice lag](../../tables/entries/distributed-practice.md) — The groups differ in the interval between rounds.
- Delay · [test lag](../../tables/entries/distributed-practice.md) — The logged Tuesday is five days after the last Thursday practice.
- Context · [provenance](../../tables/entries/claim-evidence.md) — The log supplies the dates used in the comparison.

**Initial reading** · The schedules and reported delay meet the plan.

**Change one input** · The signed answer sheets are dated Friday. Tuesday was the marking day.

**Days after final practice** · 5 → 1. All other check inputs stay fixed.

**Revised reading** · The study still contrasts schedules. It cannot answer the planned question at four or more days.

Trace `two-thursdays-initial` (complete) → `two-thursdays-revised` (incomplete).

## Tile orders

**Can the tile exercise test mixed against blocked practice after two days?**

One class alternates floor area and border length. The other finishes each type in a block. They take an unlabeled mixed test, but its date was lost. The plan requires a two-day delay.

| Competing reading | Initially | After the change |
|---|---|---|
| The exercise meets the delayed comparison plan. | unresolved | selected |
| The delay may be shorter than required. | retained-option | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Contrast | mixed versus blocked | mixed versus blocked | pass (unchanged) |
| Delay | **unknown** | 2 | unresolved → pass |

**Why these senses matter**

- Contrast · [mixed sequence](../../tables/entries/interleaved-practice.md) — The practice order changes between classes.
- Delay · [discrimination test](../../tables/entries/interleaved-practice.md) — The test needs a known date relative to the last practice.
- Context · [skill](../../tables/entries/learning-memory-attention-reasoning-skill.md) — Choosing an approach is part of the skill examined by the final task.

**Initial reading** · The practice contrast is documented. The timing remains open.

**Change one input** · The assessment register places the test three days after both classes finished.

**Days after final practice** · **unknown** → 3. All other check inputs stay fixed.

**Revised reading** · The comparison qualifies. Check prior differences between the classes before attributing an effect to the order.

Trace `tile-orders-initial` (incomplete) → `tile-orders-revised` (complete).

## Repair a route

**Did the learner demonstrate independent recovery a week after coaching?**

The exercise asks for a self-corrected turn at least seven days after coaching. The log records a correction eight days later and attributes it to a tutor prompt.

| Competing reading | Initially | After the change |
|---|---|---|
| The learner displayed the recovery skill unaided. | rejected | selected |
| The tutor supplied the correction. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Contrast | prompted recovery | self correction | fail → pass |
| Delay | 8 | 7 | pass (unchanged) |

**Why these senses matter**

- Contrast · [error recovery](../../tables/entries/human-action-error-and-recovery.md) — The source of the correction matters to the claim of recovery.
- Delay · [learning](../../tables/entries/learning-memory-attention-reasoning-skill.md) — The interval separates later performance from the coaching event.
- Context · [retrieval cue](../../tables/entries/retrieval-practice.md) — An unsolicited hint changes the cue available at the point of response.

**Initial reading** · The delayed trial is relevant but it documents assistance.

**Change one input** · The recording shows the learner turned back before the tutor spoke.

**Difference actually arranged** · prompted recovery → self correction. All other check inputs stay fixed.

**Revised reading** · This trial supports independent recovery after the delay. Performance on unfamiliar routes remains open.

Trace `repair-a-route-initial` (incomplete) → `repair-a-route-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
