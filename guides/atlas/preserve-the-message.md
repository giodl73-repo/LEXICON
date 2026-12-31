# Does the annotation preserve what this part of the exchange conveys?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `preserve-the-message`

**For whom** · A tutor checking a transcript against a signed or interpreted recording.

Locate the segment by speaker or signer and establish the kind of contribution. Compare the details the annotation retains with those needed for the intended reading. Use the recording to check timing and spatial information when words alone are insufficient.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Kind | Kind of contribution documented | matches | Kind proposed in the annotation | — |
| Details | Details retained | covers every item in | Details needed for this reading | — |

**Where to stop** · The checks concern a particular documented exchange. Conventions vary across signed languages. A gloss is a guide to a recording and cannot fully replace it.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Around the post

**Does the annotation preserve the vehicle's route around the post?**

The language instructor identifies a depicting construction in a recorded segment. The annotation names a vehicle and a post. The task requires the referent, landmark and path.

| Competing reading | Initially | After the change |
|---|---|---|
| The annotation preserves the route. | rejected | selected |
| The transcript names the objects but loses the movement. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Kind | depicting construction | depicting construction | pass (unchanged) |
| Details | vehicle, post | vehicle, post, path around | fail → pass |

**Why these senses matter**

- Kind · [classifier handshape](../../tables/entries/sign-language-classifier.md) — The instructor identifies the handshape as part of this construction.
- Details · [depicted path](../../tables/entries/sign-language-classifier.md) — The trajectory distinguishes going around from stopping beside the post.
- Context · [linear gloss](../../tables/entries/signed-language-simultaneity.md) — A short linear gloss can omit spatial information.

**Initial reading** · Retain the object labels and add an account of the movement.

**Change one input** · The signer reviews the clip and confirms a path around the post in the revised annotation.

**Details retained** · vehicle, post → vehicle, post, path around. All other check inputs stay fixed.

**Revised reading** · The route is represented for this task. Preserve the video reference for the exact motion.

Trace `around-the-post-initial` (incomplete) → `around-the-post-revised` (complete).

## Surname index

**Can the editor enter the surname Lane on the evidence of this clip?**

The signer is fingerspelling a surname. Indexing requires the full letter order and a confirmed final letter. The reviewer can identify L, A and N. The end of the clip is missing.

| Competing reading | Initially | After the change |
|---|---|---|
| The clip establishes Lane. | unresolved | selected |
| Another ending remains possible. | retained-option | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Kind | fingerspelling | fingerspelling | pass (unchanged) |
| Details | **unknown** | order L A N E, final E confirmed | unresolved → pass |

**Why these senses matter**

- Kind · [manual alphabet](../../tables/entries/fingerspelling.md) — The annotation labels a sequence of letters in the documented alphabet.
- Details · [transcription uncertainty](../../tables/entries/fingerspelling.md) — The final letter cannot be checked from this excerpt.
- Context · [grapheme](../../tables/entries/phone-phoneme-grapheme-orthography-pronunciation.md) — The registry needs a verified written sequence.

**Initial reading** · Mark the surname incomplete and retain the three recognized letters.

**Change one input** · The full recording and signer review confirm the letter order and final E.

**Details retained** · **unknown** → order L A N E, final E confirmed. All other check inputs stay fixed.

**Revised reading** · Enter Lane for this person. The video supplies no general spelling rule for similar names.

Trace `surname-index-initial` (incomplete) → `surname-index-revised` (complete).

## Overlapping address

**Does the log support simultaneous delivery of the address?**

The source track continues during interpretation of the corresponding passage. A timing note records a short lag and the tracks identify the same passage. The exercise requires both a match and timing evidence.

| Competing reading | Initially | After the change |
|---|---|---|
| The passage is interpreted simultaneously. | selected | rejected |
| The interpretation could follow a completed stretch. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Kind | delivery during source | delivery during source | pass → fail |
| Details | passage match, timing note | passage match, timing note | pass (unchanged) |

**Why these senses matter**

- Kind · [simultaneous delivery](../../tables/entries/interpreting-mode.md) — The source remains active while the rendering proceeds.
- Details · [interpretation lag](../../tables/entries/interpreting-mode.md) — Lag can be measured against corresponding material.
- Context · [live interpreting](../../tables/entries/interpreting-translation.md) — The interpretation occurs during the event.

**Initial reading** · Use the simultaneous label for this passage.

**Change one input** · The editor restores the common time origin. The interpreter begins after the speaker stops for interpretation.

**Kind of contribution documented** · delivery during source → delivery after pause. All other check inputs stay fixed.

**Revised reading** · Use the consecutive label for this passage. The audience's language and modality have not changed.

Trace `overlapping-address-initial` (complete) → `overlapping-address-revised` (incomplete).

## Star or word

**Can the caption describe the mark as a written word?**

The exhibit distinguishes a word in an orthography from a symbolic emblem. The label identifies the mark as a word and gives the reading and conventional spelling.

| Competing reading | Initially | After the change |
|---|---|---|
| The caption can treat the mark as a word. | selected | rejected |
| The mark might be a nonverbal emblem. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Kind | word sign | word sign | pass → fail |
| Details | reading, conventional spelling | reading, conventional spelling | pass (unchanged) |

**Why these senses matter**

- Kind · [symbol](../../tables/entries/metaphor-metonymy-symbol-allegory-allusion.md) — The catalog distinguishes the sign's function in the exhibit.
- Details · [orthography](../../tables/entries/phone-phoneme-grapheme-orthography-pronunciation.md) — The proposed word needs evidence in the writing system.
- Context · [spelled sequence](../../tables/entries/fingerspelling.md) — An actual letter sequence can distinguish a spelling from a descriptive label.

**Initial reading** · The caption has the evidence required for a word under this convention.

**Change one input** · The collection note identifies the star as the club emblem. The listed reading and spelling belong to its spoken nickname.

**Kind of contribution documented** · word sign → club emblem. All other check inputs stay fixed.

**Revised reading** · Describe the emblem and its nickname separately. The emblem itself does not encode that spelling here.

Trace `star-or-word-initial` (complete) → `star-or-word-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
