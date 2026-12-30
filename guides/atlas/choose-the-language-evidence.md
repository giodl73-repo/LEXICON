# Can this written record settle a question about language use?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `choose-the-language-evidence`

**For whom** · A teacher deciding what can be inferred from a spelling or a transcript.

Identify the behavior being studied. Determine what the record was designed to preserve and compare it with an independent observation of the distinction in question.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Level | Kind of language evidence available | matches | Kind the question requires | — |
| Distinctions | Distinctions retained or checked | covers every item in | Distinctions needed to decide | — |

**Where to stop** · A transcript selects details and a writing system has its own conventions. A recording scheme can omit a mark for a feature that speakers or signers use regularly.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Signed question record

**Can the available record establish the timing of the facial question marker?**

The transcript lists signs in order but omits facial movements. A video register promises a view of both hands and face. The analyst currently has the transcript only.

| Competing reading | Initially | After the change |
|---|---|---|
| The material supports a timing comparison. | rejected | rejected |
| The current record omits the visual distinction. | selected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Level | gloss alone | signed interaction | fail → pass |
| Distinctions | none found | face, hands | fail (unchanged) |

**Why these senses matter**

- Level · [language channel](../../tables/entries/language-modality.md) — The claim concerns the simultaneous behavior in the interaction.
- Distinctions · [writing selection](../../tables/entries/language-modality.md) — Both channels must be retained for the comparison.
- Context · [nonmanual marking](../../tables/entries/signed-language-simultaneity.md) — Nonmanual marking can extend over several manual signs.

**Initial reading** · A list of glosses cannot locate the facial marker.

**Change one input** · The signed recording arrives, but the frame is cropped below the brows and the coding sheet still lacks aligned views.

**Kind of language evidence available** · gloss alone → signed interaction. All other check inputs stay fixed.

**Revised reading** · The medium now fits, yet the needed evidence remains missing. Obtain a view that preserves both channels.

Trace `signed-question-record-initial` (incomplete) → `signed-question-record-revised` (incomplete).

## Pin record

**Can the annotation establish aspiration on this particular token?**

The archive identifies the same recorded occurrence of pin in both lists. The published list is broad and does not mark aspiration. The detailed annotation remains sealed.

| Competing reading | Initially | After the change |
|---|---|---|
| The released annotation explicitly records aspiration. | rejected | selected |
| The available annotation does not resolve that detail. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Level | same recorded token | same recorded token | pass (unchanged) |
| Distinctions | broad p | explicit aspiration | fail → pass |

**Why these senses matter**

- Level · [transcription target](../../tables/entries/transcription-detail.md) — Comparing conventions is useful only for the same token here.
- Distinctions · [detail mark](../../tables/entries/transcription-detail.md) — The question asks about an audible detail that the broad system omits.
- Context · [phonetic variant](../../tables/entries/allophony.md) — A phonetic variant can occur regularly despite sharing a phoneme with another realization.

**Initial reading** · The broad mark leaves the detail open.

**Change one input** · The archive releases a narrow annotation with the aspiration mark for that token.

**Distinctions retained or checked** · broad p → explicit aspiration. All other check inputs stay fixed.

**Revised reading** · The annotation now explicitly supports this realization. Acoustic verification remains a different test.

Trace `pin-record-initial` (incomplete) → `pin-record-revised` (complete).

## Sea list

**Does the score measure spelling from pronunciation?**

The class studies pairs of homophones. Each trial currently presents a written word and asks for its pronunciation. Both accepted spellings of the shared sound are in the key.

| Competing reading | Initially | After the change |
|---|---|---|
| The procedure measures choices among spellings. | rejected | selected |
| The trial runs in the opposite direction. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Level | print to sound | sound to print | fail → pass |
| Distinctions | two spelling options, shared pronunciation | two spelling options, shared pronunciation | pass (unchanged) |

**Why these senses matter**

- Level · [encoding direction](../../tables/entries/orthographic-depth.md) — The requested task starts with the sound.
- Distinctions · [mapping consistency](../../tables/entries/orthographic-depth.md) — The contrast depends on retaining both written alternatives for one pronunciation.
- Context · [grapheme](../../tables/entries/phone-phoneme-grapheme-orthography-pronunciation.md) — A grapheme is part of the written representation, which can be either input or output.

**Initial reading** · The key contains a useful pair but the prompt measures reading.

**Change one input** · The teacher plays the shared pronunciation and asks pupils to list the possible spellings, accepting both.

**Kind of language evidence available** · print to sound → sound to print. All other check inputs stay fixed.

**Revised reading** · The prompt now tests available spellings for the sound. A sentence would be needed to select one intended word.

Trace `sea-list-initial` (incomplete) → `sea-list-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
