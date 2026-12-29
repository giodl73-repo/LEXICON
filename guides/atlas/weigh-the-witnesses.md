# How much agreement does the apparatus establish?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `weigh-the-witnesses`

**For whom** · An editor reconstructing how competing readings reached the page.

Name the relationship claimed for the witnesses. Check for evidence that can separate it from coincidental agreement or editorial intervention. Keep the inference distinct from the transcribed words.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Relation | Relationship recorded | matches | Relationship claimed | — |
| Basis | Clues in the record | includes | Evidence distinguishing the claim | — |

**Where to stop** · An apparatus represents an editor's selection and conventions. Absent entries may need explicit interpretation and a family tree remains a hypothesis.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Do two indexers disagree only about what to call a copy?](#two-indexers)

## Missing siglum

**Can the editor count the unlisted copy L with the printed verb?**

The notes list every dissenting verb and leave agreement implicit. L belongs to the collation but its only record here is a cover image.

| Competing reading | Initially | After the change |
|---|---|---|
| Omission supports agreement by L. | rejected | selected |
| The surviving extent still needs checking. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Relation | departures only | departures only | pass (unchanged) |
| Basis | cover | passage present | fail → pass |

**Why these senses matter**

- Relation · [reporting convention](../../tables/entries/apparatus-silence.md) — The key says that a present witness is named here only when its verb differs.
- Basis · [witness extent](../../tables/entries/apparatus-silence.md) — Coverage of this line determines whether silence has a meaning.
- Context · [lacuna](../../tables/entries/textual-variant.md) — A gap can remove a witness from a comparison at a single place.

**Initial reading** · The convention fits. A cover does not establish the survival of this line.

**Change one input** · A folio inventory confirms the verb survives and was included in the editor's comparison.

**Clues in the record** · cover → cover, passage present. All other check inputs stay fixed.

**Revised reading** · Under this key L can be counted provisionally with the printed verb.

Trace `missing-siglum-initial` (incomplete) → `missing-siglum-revised` (complete).

## Missing port

**Is the port name supplied from a matching witness?**

The apparatus credits a second copy for the port name. Its words immediately before and after the gap match. The printed list of abbreviations assigns the note to that witness.

| Competing reading | Initially | After the change |
|---|---|---|
| The editor used another witness at this passage. | selected | rejected |
| The name comes from a conjecture. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Relation | parallel witness | parallel witness | pass → fail |
| Basis | matching flanks | matching flanks | pass (unchanged) |

**Why these senses matter**

- Relation · [supply basis](../../tables/entries/textual-supplement.md) — The annotation should name a source of the actual reading.
- Basis · [parallel fit](../../tables/entries/textual-supplement.md) — Corresponding neighbors locate the passage in both copies.
- Context · [conjectural emendation](../../tables/entries/critical-edition.md) — An editorial conjecture can be persuasive even without an attested reading.

**Initial reading** · The citation and alignment support a witness-based supplement.

**Change one input** · An erratum to the list of abbreviations identifies the sign as a conjecture. The second copy has the same flanking words but no port name.

**Relationship recorded** · parallel witness → conjecture. All other check inputs stay fixed.

**Revised reading** · The parallel locates the gap. The proposed port name is editorial.

Trace `missing-port-initial` (complete) → `missing-port-revised` (incomplete).

## Double omission

**Does the shared omission distinguish a family of copies?**

Two damaged texts appear to share a copying ancestor. Both skip between identical endings. The project requires a distinctive change unlikely to occur independently.

| Competing reading | Initially | After the change |
|---|---|---|
| The branch has a diagnostic innovation. | rejected | selected |
| Independent skipping remains a ready explanation. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Relation | common source | common source | pass (unchanged) |
| Basis | repeated ending | rare shared addition | fail → pass |

**Why these senses matter**

- Relation · [witness filiation](../../tables/entries/manuscript-stemma.md) — The catalog proposes an intermediate source for both.
- Basis · [shared innovation](../../tables/entries/manuscript-stemma.md) — An easily repeated omission fails the project's stricter test.
- Context · [transmission chain](../../tables/entries/testimony-dependence.md) — Several reports can descend from one chain of transmission.

**Initial reading** · The omission alone is a weak diagnostic under the stated test.

**Change one input** · A second locus reveals the same unusual added sentence in both copies and nowhere else in the collation.

**Clues in the record** · repeated ending → repeated ending, rare shared addition. All other check inputs stay fixed.

**Revised reading** · The additional reading supports a common branch. Borrowing between exemplars remains possible.

Trace `double-omission-initial` (incomplete) → `double-omission-revised` (complete).

## Two indexers

**Do two indexers disagree only about what to call a copy?**

One indexer says complete and another says fragment. The first counts surviving text and the second surviving leaves. Here a purely verbal dispute requires one test and different labels. The review asks for a glossary to compare their terms.

| Competing reading | Initially | After the change |
|---|---|---|
| They use different names for the same judgment. | rejected | rejected |
| They apply different coverage standards. | selected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Relation | different rules | common rule | fail (unchanged) |
| Basis | text rule, leaf rule | shared glossary | fail → pass |

**Why these senses matter**

- Relation · [verbal dispute](../../tables/entries/conceptual-dispute.md) — A verbal dispute depends on agreement about the underlying case.
- Basis · [contextual standard](../../tables/entries/ambiguity-vagueness.md) — A shared glossary makes it possible to compare the stated meanings.
- Context · [reporting convention](../../tables/entries/apparatus-silence.md) — An unspoken reporting rule can turn an apparent agreement into a disagreement.

**Initial reading** · The labels refer to different tests. The discrepancy goes beyond wording.

**Change one input** · A shared glossary is found. It describes both tests as separate options without prescribing one.

**Clues in the record** · text rule, leaf rule → text rule, leaf rule, shared glossary. All other check inputs stay fixed.

**Revised reading** · The common document clarifies the choice. The indexers still use different rules.

Trace `two-indexers-initial` (incomplete) → `two-indexers-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
