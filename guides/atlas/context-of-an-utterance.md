# Which context changes the reading?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `context-of-an-utterance`

**For whom** · A transcript editor testing an interpretation against the original exchange.

Identify the speaker, audience and span of the utterance. Write down the cues the proposed reading needs. Revisit the recording with one cue masked, restored or assigned to a different span.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Anchor | Context supplying the cue | matches | Context of the claim | — |
| Cues | Available contextual cues | covers every item in | Cues required for this reading | — |

**Where to stop** · All cues are stipulated within these fictional exchanges. A gloss can erase timing, and an inferred intention should remain open where several readings survive.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Posted tomorrow

**Did the notice promise delivery on Wednesday?**

A Tuesday repost says delivery tomorrow. The quoted speaker recorded the original on Monday. A transcript includes the full promise and the date of recording.

| Competing reading | Initially | After the change |
|---|---|---|
| The promise under consideration points to Wednesday. | rejected | selected |
| The promise under consideration points to Tuesday. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Anchor | Monday | Tuesday | fail → pass |
| Cues | recording date, full promise | recording date, full promise | pass (unchanged) |

**Why these senses matter**

- Anchor · [temporal deixis](../../tables/entries/deixis.md) — The speech event supplies the day from which tomorrow is counted.
- Cues · [shifted deixis](../../tables/entries/deixis.md) — A direct quotation may preserve its original temporal center.
- Context · [illocutionary commissive](../../tables/entries/illocutionary-force-speech-acts.md) — Repeating the words live can create a new commitment tied to a new occasion.

**Initial reading** · For the quoted promise, count from Monday. Seek evidence of a fresh commitment before moving the date.

**Change one input** · A new recording shows the speaker repeating the promise live on Tuesday.

**Context supplying the cue** · Monday → Tuesday. All other check inputs stay fixed.

**Revised reading** · The new Tuesday utterance supports a Wednesday promise. Keep the recordings separate so the earlier one retains its date.

Trace `posted-tomorrow-initial` (incomplete) → `posted-tomorrow-revised` (complete).

## Signed question

**Did the question cover the whole sequence or just its last item?**

The teaching transcript prints three labels in a line. In this session a sustained facial marker spans the questioned material. The clip crops the face until the last item.

| Competing reading | Initially | After the change |
|---|---|---|
| The signer questioned the entire sequence. | unresolved | selected |
| Only the final item was queried. | unresolved | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Anchor | three-item turn | three-item turn | pass (unchanged) |
| Cues | **unknown** | marker at onset, marker through close | unresolved → pass |

**Why these senses matter**

- Anchor · [marker scope](../../tables/entries/signed-language-simultaneity.md) — The disputed scope belongs to one continuous turn.
- Cues · [simultaneous expression](../../tables/entries/signed-language-simultaneity.md) — A linear gloss cannot carry the missing visual timing.

**Initial reading** · Leave scope open. Inspect the uncropped simultaneous channels before assigning punctuation.

**Change one input** · A synchronized second camera shows the continuous marker from the first item through the third.

**Available contextual cues** · **unknown** → marker at onset, marker through close. All other check inputs stay fixed.

**Revised reading** · The session’s stated convention supports whole-sequence scope. Its interpretation depends on this recording and convention.

Trace `signed-question-initial` (incomplete) → `signed-question-revised` (complete).

## Some seats

**Does “some seats remain” exclude the possibility that all are free?**

In a booking exchange, the clerk reports that some seats remain. The clerk can see the full seating plan. The recording ends at that point.

| Competing reading | Initially | After the change |
|---|---|---|
| The clerk implies that some seats are taken. | retained-option | rejected |
| The clerk intentionally leaves open that every seat may be free. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Anchor | booking turn | booking turn | pass (unchanged) |
| Cues | informed speaker, no cancellation in excerpt | informed speaker, no cancellation in excerpt | pass → fail |

**Why these senses matter**

- Anchor · [asserted content](../../tables/entries/implicature-presupposition.md) — The literal claim is confined to that turn.
- Cues · [cancellation test](../../tables/entries/implicature-presupposition.md) — The stronger inference is defeasible even when the speaker knows the total.
- Context · [use context](../../tables/entries/meaning-reference-interpretation-use.md) — How much the clerk is expected to say depends on the conversational purpose.

**Initial reading** · The implication is plausible given the visible plan. Even here, do not present it as a guaranteed entailment. Check the rest of the turn.

**Change one input** · The full turn continues with the clarification that all seats may still be available.

**Available contextual cues** · informed speaker, no cancellation in excerpt → informed speaker, explicit cancellation. All other check inputs stay fixed.

**Revised reading** · The clarification cancels the implication. The literal claim that seats remain still stands.

Trace `some-seats-initial` (complete) → `some-seats-revised` (incomplete).

## Changed audience

**Was the switch of language an effort to include the visitors?**

During a bilingual tour a guide changed languages just as visitors arrived. Two guides shared the microphone. The transcript identifies the speaker as addressing the visiting party.

| Competing reading | Initially | After the change |
|---|---|---|
| The speaker switched for the newcomers. | retained-option | rejected |
| The speaker quoted a familiar local phrase while talking to colleagues. | retained-option | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Anchor | visiting party | visiting party | pass → fail |
| Cues | language switch, new arrivals | language switch, new arrivals | pass (unchanged) |

**Why these senses matter**

- Anchor · [audience design](../../tables/entries/bilingual-repertoire.md) — The addressee matters more than who happened to arrive.
- Cues · [code switching](../../tables/entries/bilingual-repertoire.md) — The timing makes audience design a live explanation.

**Initial reading** · The switch is consistent with accommodation. A recording of gaze and address could distinguish the two explanations.

**Change one input** · The video shows the guide turning to the other staff for the entire switch.

**Context supplying the cue** · visiting party → colleagues. All other check inputs stay fixed.

**Revised reading** · The observed addressee weakens the visitor reading. Check the preceding turn for evidence of quotation before adopting the alternative.

Trace `changed-audience-initial` (complete) → `changed-audience-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
