# Can someone reconstruct this stage moment from the record?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `call-the-scene`

**For whom** · A deputy stage manager reading another person's production notes.

Fix the exact moment or handoff. Check for the recorded links that connect that instant to a person, position or available resource. Mark any step that would have to be guessed.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Anchor | Point in the sequence | matches | Point the request names | — |
| Record | Details in the file | covers every item in | Details needed to reconstruct the moment | — |

**Where to stop** · A documented plan can still differ from a performance. This comparison addresses the record alone.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Can the workshop hand a shared desk to the second team at signoff?](#shift-desk)

## Blue stool

**Can the understudy reconstruct the cross to the blue stool?**

A note fixes the move at a knock. A path and stool mark appear on the plan, which labels the turn left without giving a viewpoint.

| Competing reading | Initially | After the change |
|---|---|---|
| The plan supplies the required direction. | rejected | selected |
| The reader has to guess whose left is meant. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Anchor | knock | knock | pass (unchanged) |
| Record | route, stool | route, stool, orientation | fail → pass |

**Why these senses matter**

- Anchor · [cross trigger](../../tables/entries/stage-crossing.md) — The same actor moves twice in the scene.
- Record · [stage orientation](../../tables/entries/stage-crossing.md) — The stool moves between versions of the set. A direction key fixes which approach is meant.
- Context · [blocking](../../tables/entries/rehearsal-staging.md) — A blocking record places this cross in the larger arrangement.

**Initial reading** · The cue and route are recorded. Orientation is missing.

**Change one input** · The plan legend states that left is the performer's left facing the audience.

**Details in the file** · route, stool → route, stool, orientation. All other check inputs stay fixed.

**Revised reading** · The understudy can reconstruct the approach in the stated convention.

Trace `blue-stool-initial` (incomplete) → `blue-stool-revised` (complete).

## Lamp call

**Does the prompt note tell the operator when to change the lamp?**

The plan names lamp cue eight, the operator and a circled word at the door slam. The current key identifies that mark as execution.

| Competing reading | Initially | After the change |
|---|---|---|
| The note records the release. | selected | rejected |
| The mark only requests preparation. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Anchor | execution | execution | pass → fail |
| Record | operator, lamp eight | operator, lamp eight | pass (unchanged) |

**Why these senses matter**

- Anchor · [calling point](../../tables/entries/prompt-book.md) — The current key decides which stage of the call is recorded.
- Record · [cue response](../../tables/entries/prompt-book.md) — The event must be linked to an identified action.
- Context · [performance cue](../../tables/entries/improvisation-convention.md) — A signal acquires its force through an agreed performance convention.

**Initial reading** · The key and the action record locate the change at the slam.

**Change one input** · The stage manager supplies a revised key that assigns the circle to preparation.

**Point in the sequence** · execution → preparation. All other check inputs stay fixed.

**Revised reading** · The mark warns the operator. The release point still needs to be located.

Trace `lamp-call-initial` (complete) → `lamp-call-revised` (incomplete).

## Side box

**Does the box study document masking during the bow?**

The plan records the final bow, the wing edge and an open view of the actor. A sketch of the waiting area is required to confirm concealment.

| Competing reading | Initially | After the change |
|---|---|---|
| The record checks both views. | rejected | selected |
| The crew's visibility remains unchecked. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Anchor | final bow | final bow | pass (unchanged) |
| Record | wing edge, actor | wing edge, actor, waiting area | fail → pass |

**Why these senses matter**

- Anchor · [action mark](../../tables/entries/theatre-sightline.md) — The drape moves before the curtain call.
- Record · [masking edge](../../tables/entries/theatre-sightline.md) — The crew and the actor lie on different lines.
- Context · [visual occlusion](../../tables/entries/visual-viewpoint.md) — A foreground edge can hide one target while leaving another visible.

**Initial reading** · The study follows the actor's line only.

**Change one input** · A plan overlay puts the waiting crew behind the edge from the same box during the bow.

**Details in the file** · wing edge, actor → wing edge, actor, waiting area. All other check inputs stay fixed.

**Revised reading** · Both requested views are documented for the box at that moment.

Trace `side-box-initial` (incomplete) → `side-box-revised` (complete).

## Shift desk

**Can the workshop hand a shared desk to the second team at signoff?**

The handoff note names the desk and the signoff event. The reservation is for the next shift. The log omits the next team's acceptance.

| Competing reading | Initially | After the change |
|---|---|---|
| The log reconstructs a completed handoff at signoff. | rejected | selected |
| The record lacks an acceptance. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Anchor | signoff | signoff | pass (unchanged) |
| Record | desk, booking | desk, booking, acceptance | fail → pass |

**Why these senses matter**

- Anchor · [work milestone](../../tables/entries/coordinated-work.md) — The handoff is tied to a milestone in the workflow.
- Record · [reservation](../../tables/entries/operational-resource-capacity-demand.md) — A reservation allocates time without recording who took over.
- Context · [cue response](../../tables/entries/prompt-book.md) — A release needs an identifiable response when the record is used to reconstruct a handoff.

**Initial reading** · The schedule supplies a desk and time without a receipt.

**Change one input** · The second team adds its acknowledgment against the signoff record.

**Details in the file** · desk, booking → desk, booking, acceptance. All other check inputs stay fixed.

**Revised reading** · The record now documents the desk handoff. It does not show subsequent use.

Trace `shift-desk-initial` (incomplete) → `shift-desk-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
