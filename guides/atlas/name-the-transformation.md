# What changed between these two written forms?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `name-the-transformation`

**For whom** · A reader checking a catalog search that returns an unexpected spelling.

Identify the transformation before comparing the forms. Name what the comparison needs to preserve and look for a loss of exactly that information. A useful search key may discard a distinction an editor needs to recover.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Process | Operation documented | matches | Operation being assessed | — |
| Loss | Distinctions lost in the example | shares nothing with | Distinctions the task must preserve | — |

**Where to stop** · The comparison concerns the stated operation on these examples. It cannot verify a whole writing system, an individual's chosen spelling or the identity of a person.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Can the new dictionary key distinguish the two headwords?](#same-name)

## Year in heading

**Does extracting the heading preserve the order of the year?**

The editor compares copied text with the stored year. An extraction log records the loss of layout and the reversal of two digits.

| Competing reading | Initially | After the change |
|---|---|---|
| This extraction preserves the order of the digits. | rejected | selected |
| The copy changes the year. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Process | text extraction | text extraction | pass (unchanged) |
| Loss | page layout, digit order | digit order | fail → pass |

**Why these senses matter**

- Process · [order recovery](../../tables/entries/bidirectional-text.md) — The check concerns the copied string.
- Loss · [logical order](../../tables/entries/bidirectional-text.md) — The form of the heading can change without changing the year.
- Context · [orthography](../../tables/entries/phone-phoneme-grapheme-orthography-pronunciation.md) — A writing convention and a program's representation of it are different things.

**Initial reading** · Losing digit order defeats this use of the copy.

**Change one input** · A corrected extractor preserves the original sequence of digits while still dropping line layout.

**Distinctions lost in the example** · page layout, digit order → page layout. All other check inputs stay fixed.

**Revised reading** · The year survives this extraction. The visible layout is a separate task.

Trace `year-in-heading-initial` (incomplete) → `year-in-heading-revised` (complete).

## Marked pair

**Does the script conversion keep the two names distinguishable?**

Two otherwise identical names differ in one letter. A conversion table uses a mark to distinguish them in the target script. The printed outputs preserve that mark.

| Competing reading | Initially | After the change |
|---|---|---|
| The conversion preserves the tested contrast. | selected | rejected |
| The conversion merges these two spellings. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Process | script conversion | script conversion | pass (unchanged) |
| Loss | none found | letter contrast | pass → fail |

**Why these senses matter**

- Process · [transliteration rule](../../tables/entries/transliteration.md) — Both names are represented in the target script under the same rule.
- Loss · [transliteration collision](../../tables/entries/transliteration.md) — Distinct outputs retain the one difference being tested.
- Context · [translation](../../tables/entries/translation-paraphrase-equivalence-adaptation-transcreation.md) — The test concerns spelling, independently of any translation of meaning.

**Initial reading** · The pair remains distinguishable in the printed conversion.

**Change one input** · In the revised conversion table both source letters map to the same unmarked letter.

**Distinctions lost in the example** · none found → letter contrast. All other check inputs stay fixed.

**Revised reading** · The revised mapping merges this pair. Other words may still be recoverable.

Trace `marked-pair-initial` (complete) → `marked-pair-revised` (incomplete).

## Joined title

**Does the export of this romanized title keep the distinctions the project requires?**

A catalog export joins two words the rule keeps apart. It also loses tone marks. A comparison identifies no other differences. The catalog initially asks about word division.

| Competing reading | Initially | After the change |
|---|---|---|
| The export meets the stated requirement. | rejected | selected |
| The export loses a required distinction. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Process | catalog romanization | catalog romanization | pass (unchanged) |
| Loss | word boundary, tone | word boundary | fail → pass |

**Why these senses matter**

- Process · [romanization policy](../../tables/entries/catalog-romanization.md) — The selected table governs this record.
- Loss · [romanized word division](../../tables/entries/catalog-romanization.md) — The catalog tests spacing for this title. Tone is outside this particular requirement.
- Context · [variant access point](../../tables/entries/name-authority-control.md) — A variant access point can help readers reach a record under a different spelling.

**Initial reading** · The joined form fails the spacing rule.

**Change one input** · The library changes the task to testing punctuation alone. The space and tone marks are still missing.

**Distinctions the task must preserve** · word boundary → punctuation. All other check inputs stay fixed.

**Revised reading** · The export passes the punctuation test. It would still fail the earlier test of word division.

Trace `joined-title-initial` (incomplete) → `joined-title-revised` (complete).

## Same name

**Can the new dictionary key distinguish the two headwords?**

An index groups inflected words under their lexemes. Two distinct lexemes share a spelling. Separate record numbers survive in the displayed key.

| Competing reading | Initially | After the change |
|---|---|---|
| The key distinguishes the two lexemes. | selected | rejected |
| The key joins distinct lexical entries. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Process | lexeme grouping | lexeme grouping | pass (unchanged) |
| Loss | inflection | lexeme identity | pass → fail |

**Why these senses matter**

- Process · [lexeme](../../tables/entries/lexeme-word-phrase-clause-sentence-utterance.md) — The index groups forms by vocabulary item.
- Loss · [entity identity](../../tables/entries/identity-naming-classification-versioning.md) — Different inflections can share a key here. The two underlying entries must remain distinct.
- Context · [romanized name](../../tables/entries/catalog-romanization.md) — A catalog form may serve as a route to a record without uniquely identifying it.

**Initial reading** · The numbers keep the two entries distinct despite their shared spelling.

**Change one input** · The shortened key drops the record numbers. No other discriminator remains.

**Distinctions lost in the example** · inflection → inflection, lexeme identity. All other check inputs stay fixed.

**Revised reading** · The shortened key is useful for finding both entries but cannot select one of them.

Trace `same-name-initial` (complete) → `same-name-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
