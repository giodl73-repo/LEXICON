# Which change should survive the next draft?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `revise-a-scene-by-its-effect`

**For whom** · A writer deciding whether a revision solved the problem a reader encountered.

Name the intended effect before comparing versions. Choose one observable sign of that effect and examine a neighboring passage for a new cost. Retain an experiment when the intended change survives that second check.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Effect | Effect reported in the new reading | matches | Effect the writer intended | — |
| Cost | Problems found in the related passages | shares nothing with | Costs the writer has ruled out for this revision | — |

**Where to stop** · Reader reports can reveal where a scene loses someone. The author still chooses whether ambiguity, surprise or disorientation belongs there. One reading cannot settle a style for everyone.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Can the new opening preserve the child’s limited view?](#voice-through-viewpoint)

## Gate memory

**Does the new paragraph give the memory a clear exit?**

The writer wants the locking before the opening and the call in the current scene. A test reader puts the locking first and returns to the gate for the call.

| Competing reading | Initially | After the change |
|---|---|---|
| Keep the transition for the next draft. | selected | rejected |
| Revise the point where the call returns to the present scene. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Effect | locking before opening | locking before opening | pass (unchanged) |
| Cost | longer paragraph | call trapped in memory | pass → fail |

**Why these senses matter**

- Effect · [reader timeline](../../tables/entries/narrative-tense-shift.md) — The reader reconstructs the earlier action as intended.
- Cost · [return cue](../../tables/entries/narrative-tense-shift.md) — The extra length is acceptable. Moving the call into the past would change the event.
- Context · [story chronology](../../tables/entries/narrative-time.md) — Story order can differ from the order in which the narrator supplies the facts.

**Initial reading** · This reading preserves the intended sequence and return.

**Change one input** · A follow-up retelling reveals that the reader thinks the call happened in the earlier winter.

**Problems found in the related passages** · longer paragraph → longer paragraph, call trapped in memory. All other check inputs stay fixed.

**Revised reading** · Keep the entry to the memory and sharpen the return before the call.

Trace `gate-memory-initial` (complete) → `gate-memory-revised` (incomplete).

## Clerk promise

**Should the clerk’s unexpected choice stay?**

The reader identifies the promise as the reason for concealment. In the next scene an audit forces the clerk either to confess or to implicate a friend.

| Competing reading | Initially | After the change |
|---|---|---|
| Keep the choice for the next draft. | selected | rejected |
| Give the action a consequence before keeping it. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Effect | debt to mentor | debt to mentor | pass (unchanged) |
| Cost | added tension | no later consequence | pass → fail |

**Why these senses matter**

- Effect · [revealed priority](../../tables/entries/character-discovery.md) — The action makes the competing loyalty visible to this reader.
- Cost · [story consequence](../../tables/entries/character-discovery.md) — The audit changes the choices available afterward.
- Context · [motive](../../tables/entries/motive-desire-intention-rationale.md) — A motive can make two outwardly similar actions mean different things.

**Initial reading** · The choice reveals the debt and creates a new predicament.

**Change one input** · A new outline removes the audit and every later reference to the concealed error. Both versions now lead to the same situation.

**Problems found in the related passages** · added tension → no later consequence. All other check inputs stay fixed.

**Revised reading** · The motive is visible, but the experiment no longer meets the writer’s consequence test.

Trace `clerk-promise-initial` (complete) → `clerk-promise-revised` (incomplete).

## Messenger scenes

**Is the combined scene ready for a sentence pass?**

The outline shows one refusal instead of two. A reader sees the seal in the combined scene and recognizes it in the final chapter.

| Competing reading | Initially | After the change |
|---|---|---|
| The merge has removed the repetition and kept the clue. | selected | rejected |
| The clue needs restoring before line editing. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Effect | one refusal | one refusal | pass (unchanged) |
| Cost | faster pacing | unprepared recognition | pass → fail |

**Why these senses matter**

- Effect · [scene inventory](../../tables/entries/draft-revision-order.md) — The merged passage removes the duplicate action.
- Cost · [payoff recheck](../../tables/entries/draft-revision-order.md) — The reader can still explain how the seal was recognized.
- Context · [settlement cue](../../tables/entries/narrative-closure.md) — A final settlement depends on a cue the audience has had a chance to see.

**Initial reading** · Keep the merge and proceed to wording.

**Change one input** · In the latest copy the seal has been cut. The fresh reader can no longer explain the recognition.

**Problems found in the related passages** · faster pacing → unprepared recognition. All other check inputs stay fixed.

**Revised reading** · Restore the preparation first. The shorter structure by itself is insufficient.

Trace `messenger-scenes-initial` (complete) → `messenger-scenes-revised` (incomplete).

## Voice through viewpoint

**Can the new opening preserve the child’s limited view?**

The writer wants a close account from the child’s perspective without adult hindsight. A reader infers only what the child notices. The language belongs to the child’s present world.

| Competing reading | Initially | After the change |
|---|---|---|
| Keep the limited opening. | selected | rejected |
| Remove a disclosure that depends on the adult narrator’s later knowledge. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Effect | child perspective | child perspective | pass (unchanged) |
| Cost | short sentences | adult hindsight | pass → fail |

**Why these senses matter**

- Effect · [internal focalization](../../tables/entries/narrator-focalization.md) — The reader follows what the child can perceive in the room.
- Cost · [narrative voice](../../tables/entries/stance-tone-voice-mood-atmosphere.md) — The short syntax introduces no knowledge beyond the scene.
- Context · [scene now](../../tables/entries/narrative-tense-shift.md) — The scene’s present is the reference point for what the child can know here.

**Initial reading** · The limited opening works on this reading.

**Change one input** · An added aside gives the outcome of the parents’ dispute twenty years later in the adult narrator’s voice.

**Problems found in the related passages** · short sentences → adult hindsight. All other check inputs stay fixed.

**Revised reading** · The aside breaks the declared limit. Move it or reconsider the narrative contract.

Trace `voice-through-viewpoint-initial` (complete) → `voice-through-viewpoint-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
