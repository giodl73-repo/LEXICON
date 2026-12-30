# Which convention accounts for the mark on this page?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `place-a-written-mark`

**For whom** · An editor distinguishing what belongs to a passage from what belongs to its presentation.

Find the unit that contains the mark, then name the authority for the intended rendering. Apply that convention to the entire unit. In a historical description, preserve what the witness actually shows.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Unit | Unit marked in the example | matches | Unit the proposed treatment assumes | — |
| Warrant | Rules or observations documented here | includes | Rule or observation needed for this treatment | — |

**Where to stop** · Style and transcription policies govern particular texts. A local practice can be coherent even where a different editor would make another choice.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [May the reading edition regularize capitals in the heading?](#preserved-capitals)

## Closing gate

**Should the last full stop fall inside the parenthesis?**

The guide follows the MLA advice for separate sentences and embedded asides. A period has already closed the main sentence. A complete sentence then appears in parentheses.

| Competing reading | Initially | After the change |
|---|---|---|
| Put the last period inside. | selected | rejected |
| Use the main sentence’s period after the closing parenthesis. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Unit | separate sentence | separate sentence | pass → fail |
| Warrant | separate aside, embedded aside | separate aside | pass (unchanged) |

**Why these senses matter**

- Unit · [independent aside](../../tables/entries/parenthetical-stop.md) — The preceding period and full new statement give the aside its own boundary.
- Warrant · [terminal stop](../../tables/entries/parenthetical-stop.md) — The guide explicitly covers independent parenthetical sentences.
- Context · [sentence](../../tables/entries/lexeme-word-phrase-clause-sentence-utterance.md) — A sentence boundary can matter more than the number of clauses.

**Initial reading** · The period closes the independent sentence inside its parentheses.

**Change one input** · The author replaces the second sentence with a short time phrase and attaches it before the main stop.

**Unit marked in the example** · separate sentence → tail of main sentence. All other check inputs stay fixed.

**Revised reading** · The time phrase is now inside the host sentence. Put its stop after the closing parenthesis.

Trace `closing-gate-initial` (complete) → `closing-gate-revised` (incomplete).

## Soil heading

**Does the heading require a capital T in Long-Term?**

The project uses APA title case for its display headings and sentence case for its reference titles. The expression begins the heading and joins two major elements.

| Competing reading | Initially | After the change |
|---|---|---|
| The second element takes a capital in this location. | selected | rejected |
| It takes a lowercase initial in this location. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Unit | APA title case | APA title case | pass → fail |
| Warrant | two major elements, initial position | two major elements | pass (unchanged) |

**Why these senses matter**

- Unit · [case scheme](../../tables/entries/hyphenated-title.md) — The display instruction selects the convention.
- Warrant · [hyphen parts](../../tables/entries/hyphenated-title.md) — The chosen expression qualifies for the rule about both parts.
- Context · [title rule](../../tables/entries/serial-title-change.md) — The same work can have a title governed by a different rule when displayed elsewhere.

**Initial reading** · Use Long-Term in this heading.

**Change one input** · The entry is moved to the reference list, which the project sets in sentence case.

**Unit marked in the example** · APA title case → sentence case. All other check inputs stay fixed.

**Revised reading** · Use Long-term at the beginning of this entry. The name of the work has not changed.

Trace `soil-heading-initial` (complete) → `soil-heading-revised` (incomplete).

## Recitation witness

**Does this archive show that a particular class recited the sign?**

A local primer includes the sign. A teacher’s dated notebook describes the items the class recited after the last letters. Both sources are from the same school and term.

| Competing reading | Initially | After the change |
|---|---|---|
| The record documents the class reciting the sign. | selected | rejected |
| The archive documents its printed position alone. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Unit | spoken list | spoken list | pass → fail |
| Warrant | dated class account, local book | dated class account | pass (unchanged) |

**Why these senses matter**

- Unit · [recited series](../../tables/entries/alphabet-recitation.md) — The teacher reports the class’s recitation including the sign.
- Warrant · [teaching witness](../../tables/entries/alphabet-recitation.md) — The account is tied to the pupils and period in the question.
- Context · [comparison alphabet](../../tables/entries/historical-letterform.md) — A comparison alphabet can identify a character without establishing what pupils called it.

**Initial reading** · The archive supports this local instance of recitation.

**Change one input** · A full reading shows the teacher was recording the order on the page, including the sign, without describing what pupils said.

**Unit marked in the example** · spoken list → printed inventory. All other check inputs stay fixed.

**Revised reading** · Limit the conclusion to the printed list. Seek a record of recitation before extending it to speech.

Trace `recitation-witness-initial` (complete) → `recitation-witness-revised` (incomplete).

## Preserved capitals

**May the reading edition regularize capitals in the heading?**

The edition’s brief explicitly permits regularized capitalization in headings and reserves exact letter case for the diplomatic transcript. The author’s spellings otherwise remain.

| Competing reading | Initially | After the change |
|---|---|---|
| The reading heading may use regular capitals. | selected | rejected |
| The heading must reproduce the manuscript case. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Unit | reading edition | reading edition | pass → fail |
| Warrant | capitalization policy, spelling policy | capitalization policy | pass (unchanged) |

**Why these senses matter**

- Unit · [editorial normalization](../../tables/entries/critical-edition.md) — The permission applies to the reader-facing text.
- Warrant · [transcription policy](../../tables/entries/historical-letterform.md) — A specific rule addresses the feature in question.
- Context · [heading rendering](../../tables/entries/hyphenated-title.md) — Capitalization can reflect the use to which the heading is being put.

**Initial reading** · Apply the declared regularization to the reading text and keep the transcript available.

**Change one input** · The compositor identifies the page as part of the diplomatic transcript under the same two-part policy.

**Unit marked in the example** · reading edition → diplomatic transcript. All other check inputs stay fixed.

**Revised reading** · Preserve the manuscript case on this page.

Trace `preserved-capitals-initial` (complete) → `preserved-capitals-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
