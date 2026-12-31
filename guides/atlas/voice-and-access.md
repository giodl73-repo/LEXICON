# Who speaks, and who could know?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `voice-and-access`

**For whom** · A reader comparing possible sources of a sentence in a story.

Mark the narrative level and distinguish the voice that tells the sentence from the perspective that supplies its information. List only the observations or thoughts available at that point. Compare them with what the reading attributes to the speaker.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Level | Level of the evidence | matches | Level of the proposed reading | — |
| Access | Information available there | covers every item in | Information the reading requires | — |

**Where to stop** · Passing the access test makes a reading possible. Irony, reliability, style and the views of a historical author still need separate arguments.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Closed shutters

**Can the daughter see who is waiting on the quay?**

A third-person teller follows a daughter behind closed shutters. She hears two footsteps. The next sentence identifies a sailor carrying a blue parcel, without saying who noticed it.

| Competing reading | Initially | After the change |
|---|---|---|
| The daughter recognizes the sailor by sight. | rejected | selected |
| The identification might come from the teller’s wider view. | selected | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Level | main story | main story | pass (unchanged) |
| Access | footsteps | view of quay, sailor | fail → pass |

**Why these senses matter**

- Level · [narrating voice](../../tables/entries/narrator-focalization.md) — The telling has not entered an embedded account.
- Access · [internal focalization](../../tables/entries/narrator-focalization.md) — The character’s sensory access constrains a reading through her eyes.
- Context · [narrative voice](../../tables/entries/stance-tone-voice-mood-atmosphere.md) — Grammatical voice and limits on knowledge are independent choices in this passage.

**Initial reading** · The auditory evidence cannot carry the visual identification. A temporary shift of perspective fits the passage.

**Change one input** · An intervening line shows her looking through a gap and recognizing the sailor.

**Information available there** · footsteps → footsteps, view of quay, sailor. All other check inputs stay fixed.

**Revised reading** · Her view now permits the identification. Third-person narration remains unchanged even if the perspective stays with her.

Trace `closed-shutters-initial` (incomplete) → `closed-shutters-revised` (complete).

## Borrowed exclamation

**Whose impatience colors the sentence about another endless Tuesday?**

A clerk watches the office clock. The narration stays in the third person but breaks into an exclamation about another endless Tuesday. Earlier pages containing the clerk’s usual speech are missing.

| Competing reading | Initially | After the change |
|---|---|---|
| The narration borrows the clerk’s habitual phrasing. | unresolved | selected |
| The narrator supplies an independent wry comment. | retained-option | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Level | office scene | office scene | pass (unchanged) |
| Access | **unknown** | clerk’s repeated phrase, clock in view | unresolved → pass |

**Why these senses matter**

- Level · [free indirect style](../../tables/entries/free-indirect-discourse.md) — The expressive break sits within the clerk’s scene.
- Access · [expressive cue](../../tables/entries/free-indirect-discourse.md) — A match to the clerk’s diction would support an echo.
- Context · [dual voicing](../../tables/entries/free-indirect-discourse.md) — A sentence need not assign grammar and evaluation to the same voice.

**Initial reading** · Keep both readings in play. Look for a recurrence in the clerk’s own speech.

**Change one input** · Earlier dialogue has the clerk use the same unusual phrase twice while looking at the clock.

**Information available there** · **unknown** → clerk’s repeated phrase, clock in view. All other check inputs stay fixed.

**Revised reading** · The echo strengthens a free indirect reading. It can carry the clerk’s impatience alongside the narrator’s inflection.

Trace `borrowed-exclamation-initial` (incomplete) → `borrowed-exclamation-revised` (complete).

## Editor and captain

**Who claims the island has no inhabitants?**

An editor introduces a captain’s journal. The disputed sentence appears between two dated shipboard entries. The captain saw the shore at low tide. The editor never traveled.

| Competing reading | Initially | After the change |
|---|---|---|
| The framing editor endorses an empty island. | rejected | selected |
| The disputed claim belongs to the captain’s own account. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Level | journal | editorial frame | fail → pass |
| Access | shore at low tide | shore at low tide | pass (unchanged) |

**Why these senses matter**

- Level · [narrative level](../../tables/entries/frame-narrative.md) — A claim inside the journal need not be the editor’s assertion.
- Access · [narratorial access](../../tables/entries/narratorial-reliability.md) — The captain’s account supplies a narrow observational basis.

**Initial reading** · Attribute the sentence first to the captain. An unoccupied shore at one tide does not establish an uninhabited island.

**Change one input** · A displaced closing quotation mark places the sentence in the editor’s summary of the journal.

**Level of the evidence** · journal → editorial frame. All other check inputs stay fixed.

**Revised reading** · The editor now makes the broader assertion using the captain’s limited evidence. Its weak support survives the change of speaker.

Trace `editor-and-captain-initial` (incomplete) → `editor-and-captain-revised` (complete).

## Preface promise

**Does the opening promise of perfect accuracy express the novelist’s personal belief?**

A fictional editor signs a preface promising exact dates. The novel later gives two birthdays for the hero. A critic cites the promise as a statement by the historical novelist.

| Competing reading | Initially | After the change |
|---|---|---|
| The novelist personally warrants the dates. | unresolved | selected |
| The fictional editor’s promise sets up a joke about unreliable records. | retained-option | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Level | fictional preface | historical correspondence | fail → pass |
| Access | promise, two birthdays | promise, two birthdays | pass (unchanged) |

**Why these senses matter**

- Level · [authorial persona](../../tables/entries/implied-author.md) — A constructed persona cannot stand in for a documented personal statement.
- Access · [internal discrepancy](../../tables/entries/narratorial-reliability.md) — The discrepancy matters to either interpretation.
- Context · [implied author](../../tables/entries/implied-author.md) — A pattern of irony inferred from the whole work belongs to a different argument.
- Context · [persona](../../tables/entries/persona-self-presentation-mask-disguise-avatar.md) — The editor who signs the preface is a constructed speaking identity.

**Initial reading** · The preface and discrepancy support a reading of the fictional editor. Seek independent statements before discussing personal beliefs.

**Change one input** · A dated private letter in the author’s hand also makes the same personal promise about the dates.

**Level of the evidence** · fictional preface → historical correspondence. All other check inputs stay fixed.

**Revised reading** · The letter supplies a personal commitment. It still cannot decide whether the contradiction in the novel was deliberate.

Trace `preface-promise-initial` (incomplete) → `preface-promise-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
