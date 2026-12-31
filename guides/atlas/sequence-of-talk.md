# What is the next speaker doing here?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `sequence-of-talk`

**For whom** · A transcript editor deciding how to annotate a short exchange.

Identify the prior action to which the turn could respond. Match it to the proposed reading, then look for the participants' own evidence in timing, repetition or what they do next.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Anchor | Earlier action addressed | matches | Earlier action presupposed | — |
| Uptake | Cues in the sequence | includes | Cue needed for the annotation | — |

**Where to stop** · The checks identify support for one reading in the supplied extract. Tone, gesture and missing turns can leave alternatives open.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Name at end

**Did Ali select June to answer before she began?**

Ali asks who has the key and says June's name. A quick transcript places the name before June's answer. The editor requires evidence that the nomination preceded her start.

| Competing reading | Initially | After the change |
|---|---|---|
| June took a turn allocated by Ali. | selected | rejected |
| June may have begun on her own. | rejected | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Anchor | key question | key question | pass (unchanged) |
| Uptake | name before answer | name before answer | pass → fail |

**Why these senses matter**

- Anchor · [next speaker selection](../../tables/entries/turn-taking.md) — The nomination must relate to this question.
- Uptake · [transition opportunity](../../tables/entries/turn-taking.md) — The onset order establishes whether the address was available to June.
- Context · [illocutionary question](../../tables/entries/illocutionary-force-speech-acts.md) — The question makes an answer relevant.

**Initial reading** · The initial transcript supports prior selection.

**Change one input** · Separate microphones put June's first syllable just before Ali begins the name.

**Cues in the sequence** · name before answer → name after answer starts. All other check inputs stay fixed.

**Revised reading** · The spoken nomination came too late to explain the start. A visible cue remains possible.

Trace `name-at-end-initial` (complete) → `name-at-end-revised` (incomplete).

## Thirty or thirteen

**Did the passenger repair the number after the clerk asked?**

The passenger names a platform. The clerk asks which number. The transcript attributes the clarified digits to the clerk as well.

| Competing reading | Initially | After the change |
|---|---|---|
| The clerk initiated repair and the passenger supplied it. | rejected | selected |
| The clerk supplied a candidate answer. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Anchor | clerk query | clerk query | pass (unchanged) |
| Uptake | clerk gives digits | passenger gives digits | fail → pass |

**Why these senses matter**

- Anchor · [repair initiation](../../tables/entries/repair-in-conversation.md) — The question identifies who initiated the repair.
- Uptake · [repair solution](../../tables/entries/repair-in-conversation.md) — The speaker of the clarified digits resolves the annotation.
- Context · [request](../../tables/entries/interaction-request-response-correlation.md) — The query requests a clarification rather than a new ticket.

**Initial reading** · On this transcription the passenger has yet to supply the solution.

**Change one input** · A second recording assigns the two digits to the passenger's voice.

**Cues in the sequence** · clerk gives digits → passenger gives digits. All other check inputs stay fixed.

**Revised reading** · Code repair by the original speaker following initiation by the other participant.

Trace `thirty-or-thirteen-initial` (incomplete) → `thirty-or-thirteen-revised` (complete).

## Friday dinner

**Does the next recorded turn establish acceptance of the invitation?**

A host invites Rowan. Rowan asks which day. A note says the next extract contains an answer to the day question. Its wording is missing.

| Competing reading | Initially | After the change |
|---|---|---|
| The extract records acceptance of the invitation. | rejected | rejected |
| It may simply resolve the question about timing. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Anchor | day question | invitation | fail (unchanged) |
| Uptake | **unknown** | acceptance | unresolved → fail |

**Why these senses matter**

- Anchor · [pair opening](../../tables/entries/adjacency-pair.md) — An answer about timing belongs to the inserted sequence.
- Uptake · [pair response](../../tables/entries/adjacency-pair.md) — The missing words could include an additional action.
- Context · [conversation](../../tables/entries/communication-conversation-discourse-narrative-dialogue.md) — The invitation can stay open across several turns.

**Initial reading** · The note supports a timing answer. It cannot support an acceptance yet.

**Change one input** · The restored line reads Friday and ends there.

**Cues in the sequence** · **unknown** → day supplied. All other check inputs stay fixed.

**Revised reading** · The line supplies a day. Continue to the guest's later turn for a response to the invitation.

Trace `friday-dinner-initial` (incomplete) → `friday-dinner-revised` (incomplete).

## Receipt or answer

**Has the volunteer answered the request for a room number?**

A visitor asks which room. The volunteer replies that the question was received and then looks at the directory. The transcript ends there.

| Competing reading | Initially | After the change |
|---|---|---|
| The exchange contains the requested answer. | rejected | selected |
| The volunteer has acknowledged the request. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Anchor | room request | room request | pass (unchanged) |
| Uptake | receipt confirmed | room supplied | fail → pass |

**Why these senses matter**

- Anchor · [dialogue](../../tables/entries/communication-conversation-discourse-narrative-dialogue.md) — The dialogue establishes what information is being sought.
- Uptake · [response](../../tables/entries/interaction-request-response-correlation.md) — An answer would supply the room number.
- Context · [response relevance](../../tables/entries/adjacency-pair.md) — The initial request leaves a specific next action relevant.

**Initial reading** · Code an acknowledgment and leave the request pending.

**Change one input** · The next recorded words give room eighteen.

**Cues in the sequence** · receipt confirmed → receipt confirmed, room supplied. All other check inputs stay fixed.

**Revised reading** · The volunteer has now answered. Whether room eighteen is correct needs another source.

Trace `receipt-or-answer-initial` (incomplete) → `receipt-or-answer-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
