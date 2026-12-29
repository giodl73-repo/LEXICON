# What can the spectator infer across the cut?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `locate-the-cut`

**For whom** · A film editor comparing a sequence with a continuity note.

Choose a shot boundary and identify the spatial relation the reading requires. Check whether the paired shots supply a cue for it. Keep an inference about space separate from a fact visible in the frame.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Relation | Relationship described | matches | Relationship assumed | — |
| Cue | Details in the sequence | includes | Cue required for this reading | — |

**Where to stop** · A continuity convention can be deliberately unsettled. The test cannot recover the actual layout of a set from an edited sequence.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Does the second account establish why the gate closed?](#locked-letter)

## Opposite banks

**Can a change of camera side explain the ferry's reversal on screen?**

The ferry runs parallel to the riverbanks. It appears to reverse direction between shots. The position log puts both cameras on one bank. A buoy beside the ferry identifies the same stretch of river in both shots.

| Competing reading | Initially | After the change |
|---|---|---|
| The record supports a change of side. | rejected | selected |
| Both cameras stayed on the same side. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Relation | same side | opposite sides | fail → pass |
| Cue | buoy | buoy | pass (unchanged) |

**Why these senses matter**

- Relation · [camera side](../../tables/entries/screen-direction.md) — A change across the axis is the proposed explanation.
- Cue · [look match](../../tables/entries/screen-direction.md) — The buoy identifies the stretch of river shared by the shots.
- Context · [continuity cue](../../tables/entries/image-montage.md) — A visible landmark can maintain continuity across a cut.

**Initial reading** · The buoy links the shots. The recorded positions contradict the change of side.

**Change one input** · The second operator's log places the camera on the opposite bank across the ferry's line of travel.

**Relationship described** · same side → opposite sides. All other check inputs stay fixed.

**Revised reading** · The revised positions can explain the reversal. They alone cannot show whether the ferry also turned.

Trace `opposite-banks-initial` (incomplete) → `opposite-banks-revised` (complete).

## Watch face

**Can the editor describe the second view as a closer shot of the same watch?**

The shot list names one watch in both shots. A full strap fits into the first frame. The second cuts the strap and fills the frame with the dial.

| Competing reading | Initially | After the change |
|---|---|---|
| The sequence tightens on one object. | selected | rejected |
| The two dials belong to different objects. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Relation | same watch | same watch | pass → fail |
| Cue | cropped strap, dial fills frame | dial fills frame | pass (unchanged) |

**Why these senses matter**

- Relation · [shot subject](../../tables/entries/shot-scale.md) — The claim requires the same scale reference.
- Cue · [frame extent](../../tables/entries/shot-scale.md) — The dial's share of the image distinguishes the two views.
- Context · [facsimile claim](../../tables/entries/facsimile-reproduction.md) — A reproduction may preserve detail while changing scale.

**Initial reading** · The tighter framing is supported. The means of achieving it remains open.

**Change one input** · A prop record identifies the second dial as part of a much larger clock.

**Relationship described** · same watch → different watches. All other check inputs stay fixed.

**Revised reading** · The close view now belongs to another prop. The single-watch comparison fails.

Trace `watch-face-initial` (complete) → `watch-face-revised` (incomplete).

## Hall chime

**Does the sequence present the chime as coming from the hall?**

A cue label is illegible. The current shot shows an empty room. The reading requires an in-story source and someone responding toward the hall.

| Competing reading | Initially | After the change |
|---|---|---|
| The sequence establishes a hall source. | rejected | rejected |
| The required cues are incomplete. | selected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Relation | **unknown** | in story | unresolved → pass |
| Cue | empty room | turn toward hall | fail (unchanged) |

**Why these senses matter**

- Relation · [story source](../../tables/entries/offscreen-space.md) — A sound in the audience track alone need not be in the represented world.
- Cue · [orienting response](../../tables/entries/offscreen-space.md) — The proposed location needs a directional clue.
- Context · [sound source](../../tables/entries/sound-audition.md) — A heard sound can have several candidate sources.

**Initial reading** · The illegible label leaves the first issue open and the empty room offers no response.

**Change one input** · The editor confirms that the chime belongs to the action.

**Relationship described** · **unknown** → in story. All other check inputs stay fixed.

**Revised reading** · The sound belongs to the story. Its location still lacks the required cue.

Trace `hall-chime-initial` (incomplete) → `hall-chime-revised` (incomplete).

## Locked letter

**Does the second account establish why the gate closed?**

A plot outline makes delivery of a letter the reason for locking the gate. A town chronicler reports both events without stating a connection. The critic wants an explicit link in that voice.

| Competing reading | Initially | After the change |
|---|---|---|
| The account states the dependency. | rejected | selected |
| The link remains an inference from sequence. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Relation | letter before lock | letter causes lock | fail → pass |
| Cue | chronicler, dates | chronicler | pass (unchanged) |

**Why these senses matter**

- Relation · [plot dependency](../../tables/entries/plot-function.md) — An earlier event can occur without causing the next.
- Cue · [narrative voice](../../tables/entries/stance-tone-voice-mood-atmosphere.md) — The attributed statement must come from the requested voice.
- Context · [source reveal](../../tables/entries/offscreen-space.md) — A later disclosure can clarify an earlier event without changing its time.

**Initial reading** · Both dates come from the right source. Their order alone establishes no motive.

**Change one input** · A recovered line in the same account says the keeper acted because of the letter.

**Relationship described** · letter before lock → letter causes lock. All other check inputs stay fixed.

**Revised reading** · The chronicler now supplies the claimed dependency. The reliability of that explanation remains open.

Trace `locked-letter-initial` (incomplete) → `locked-letter-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
