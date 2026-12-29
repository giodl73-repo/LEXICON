# Is this the expected word form in this context?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `form-in-its-environment`

**For whom** · A language tutor annotating a learner's example.

Identify the part of the form that varies. Name the local condition that licenses the proposed variant. Look for a feature that blocks that analysis before generalizing beyond the example.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Trigger | Features present | includes | Feature licensing the form | — |
| Block | Other features identified | shares nothing with | Features blocking this reading | — |

**Where to stop** · Each example specifies its own language and construction. A pattern in one language supplies no rule for another.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Hotel heading

**Should the singular article in the heading be written l’?**

The heading names hôtel. The exercise treats a vowel onset as licensing elision unless the noun has h aspiré. The lookup marks h muet.

| Competing reading | Initially | After the change |
|---|---|---|
| Use the elided article. | selected | rejected |
| A lexical exception might block the elision. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Trigger | vowel onset | vowel onset | pass (unchanged) |
| Block | h muet | h aspiré | pass → fail |

**Why these senses matter**

- Trigger · [following vowel](../../tables/entries/french-elision.md) — The spoken form begins with a vowel sound.
- Block · [aspirate h](../../tables/entries/french-elision.md) — The dictionary class permits elision for hôtel.
- Context · [orthography](../../tables/entries/phone-phoneme-grapheme-orthography-pronunciation.md) — The apostrophe is the spelling consequence of this analysis.

**Initial reading** · Write l’hôtel for this heading.

**Change one input** · The author replaces hôtel with héros. The new noun also begins with a vowel sound but belongs to the blocking class.

**Other features identified** · h muet → h aspiré. All other check inputs stay fixed.

**Revised reading** · Write le héros. The silent initial alone cannot determine the result.

Trace `hotel-heading-initial` (complete) → `hotel-heading-revised` (incomplete).

## Plural labels

**Does the second sound belong in the set of regular plural realizations?**

The first token is cats. The second is transcribed as dogs in a list of animals. The exercise requires a plural noun context and excludes possessive and verb endings.

| Competing reading | Initially | After the change |
|---|---|---|
| Both endings realize plural number. | selected | rejected |
| The second ending might do a different job. | rejected | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Trigger | plural noun | plural noun | pass → fail |
| Block | noun number | possessive, verb agreement | pass (unchanged) |

**Why these senses matter**

- Trigger · [morpheme identity](../../tables/entries/allomorphy.md) — The second label names more than one animal in this list.
- Block · [realization set](../../tables/entries/allomorphy.md) — The context distinguishes the ending from other similar sounds.
- Context · [morpheme](../../tables/entries/morpheme-inflection-derivation-compounding-word-formation.md) — The proposed common unit is grammatical plural number.

**Initial reading** · Group the two pronunciations as variants for this exercise.

**Change one input** · The audio log identifies the second token as dog without an ending. A final sound came from the next word.

**Features present** · plural noun → singular noun. All other check inputs stay fixed.

**Revised reading** · Remove the second token. No second plural realization is established by this recording.

Trace `plural-labels-initial` (complete) → `plural-labels-revised` (incomplete).

## White houses

**Does blancas agree with the intended noun here?**

The learner captions a picture with casas blancas. For this adjective the tutor requires feminine gender and treats a singular controller as incompatible with blancas.

| Competing reading | Initially | After the change |
|---|---|---|
| Blancas fits the intended noun. | selected | rejected |
| The noun may require a singular form. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Trigger | feminine | feminine | pass (unchanged) |
| Block | plural | singular | pass → fail |

**Why these senses matter**

- Trigger · [grammatical gender](../../tables/entries/spanish-adjective-agreement.md) — Casa is grammatically feminine.
- Block · [grammatical number](../../tables/entries/spanish-adjective-agreement.md) — The plural form fits casas.
- Context · [inflection](../../tables/entries/morpheme-inflection-derivation-compounding-word-formation.md) — The ending expresses features within the same adjective.

**Initial reading** · Accept the agreement in casas blancas.

**Change one input** · The editor changes the caption to name one casa and leaves the adjective unchanged.

**Other features identified** · plural → singular. All other check inputs stay fixed.

**Revised reading** · Use blanca with casa. The required gender remains the same.

Trace `white-houses-initial` (complete) → `white-houses-revised` (incomplete).

## Past or new word

**Is walked an inflected form in this English line?**

The line says the children walked home yesterday. The exercise requires a tense contrast on a verb and excludes formation of a new lexeme.

| Competing reading | Initially | After the change |
|---|---|---|
| Walked is an inflection here. | selected | unresolved |
| The ending may have created a different lexical item. | rejected | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Trigger | verb carrying tense | verb carrying tense | pass → fail |
| Block | same lexeme | new lexeme | pass (unchanged) |

**Why these senses matter**

- Trigger · [syntax](../../tables/entries/syntax-grammar-acceptability-grammaticality-usage.md) — The predicate supplies a grammatical position for past tense.
- Block · [inflection](../../tables/entries/morpheme-inflection-derivation-compounding-word-formation.md) — The word changes tense while keeping the lexical verb.
- Context · [morpheme identity](../../tables/entries/allomorphy.md) — Identify the grammatical function before analyzing the sound of the ending.

**Initial reading** · Describe walked as a past-tense form in this line.

**Change one input** · A new example under review reads the much-walked path. The form now modifies a noun.

**Features present** · verb carrying tense → modifier. All other check inputs stay fixed.

**Revised reading** · The finite-tense test no longer applies. Investigate the participial construction before classifying its formation.

Trace `past-or-new-word-initial` (complete) → `past-or-new-word-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
