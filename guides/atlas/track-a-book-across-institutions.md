# What changed when the book moved to a different institution?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `track-a-book-across-institutions`

**For whom** · A librarian comparing descriptions of a book in a publisher's catalog, a reading collection and a school register.

Fix the edition, physical copy or policy file to which the statement belongs. Identify the layer of evidence, from cover to text to reader marks and institutional action. Ask whether the same conclusion would hold for another copy or setting.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Object | Unit identified by the record | matches | Unit named in the claim | — |
| Evidence | Documented layers of evidence | covers every item in | Layers required for this claim | — |

**Where to stop** · A documented change to a copy, its framing or its availability cannot automatically be extended to the work as a whole or to every reader.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Harbor jacket

**Did the second edition introduce a new promise on its jacket?**

The same novel appears in two editions. The publisher's file has a photograph of the first jacket and a draft advertisement for the second. The claim concerns the second edition as issued.

| Competing reading | Initially | After the change |
|---|---|---|
| The issued second jacket documents the new promise. | unresolved | selected |
| The advertisement may never have appeared on the jacket. | retained-option | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Object | second edition | second edition | pass (unchanged) |
| Evidence | first jacket, advertisement | first jacket, second jacket | fail → pass |

**Why these senses matter**

- Object · [peritext](../../tables/entries/literary-paratext.md) — The inquiry is about the presentation of a particular edition.
- Evidence · [edition framing change](../../tables/entries/literary-paratext.md) — A comparison of issued jackets needs both physical presentations.
- Context · [paratextual framing](../../tables/entries/literary-translation-reception.md) — The surrounding presentation can change independently of the literary text.

**Initial reading** · The advertisement supports a proposed framing. The second jacket is still missing.

**Change one input** · A dated deposit copy preserves the second jacket with the new promise printed on it.

**Documented layers of evidence** · first jacket, advertisement → first jacket, advertisement, second jacket. All other check inputs stay fixed.

**Revised reading** · The jacket change is now documented across editions. Its effect on actual readers remains open.

Trace `harbor-jacket-initial` (incomplete) → `harbor-jacket-revised` (complete).

## School reader

**Does the passage map establish how the school edition abridges the named novel?**

The school edition claims to shorten the whole novel. A comparison sheet gives cuts and joins across the entire story, but its header names an earlier retelling as the reference. The inquiry names the original novel.

| Competing reading | Initially | After the change |
|---|---|---|
| The map documents cuts from the original novel. | rejected | selected |
| The map may describe only the relationship to a retelling. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Object | earlier retelling | original novel | fail → pass |
| Evidence | cuts, joins, whole span | cuts, joins, whole span | pass (unchanged) |

**Why these senses matter**

- Object · [source extent](../../tables/entries/literary-abridgment.md) — The reference work fixes the meaning of each documented omission.
- Evidence · [abridgment strategy](../../tables/entries/literary-abridgment.md) — A map of the reduced whole must extend beyond one excerpt.
- Context · [editorial base](../../tables/entries/critical-edition.md) — The editorial base determines which differences the comparison can support.

**Initial reading** · The map is detailed but appears tied to a different reference.

**Change one input** · The source key and matched passages verify that the original novel supplied the reference. The header was copied from another file.

**Unit identified by the record** · earlier retelling → original novel. All other check inputs stay fixed.

**Revised reading** · Use the verified map to describe the abridgment relative to that source edition.

Trace `school-reader-initial` (incomplete) → `school-reader-revised` (complete).

## Pencil reader

**Does this copy document the first owner's objection to the ending?**

The marked copy is securely identified. A dated letter in the owner's hand cites the closing page and identifies the pencil objection as the owner's own. The archive initially links the letter to this copy.

| Competing reading | Initially | After the change |
|---|---|---|
| The objection can be attributed to the first owner of this copy. | selected | unresolved |
| A different reader could have marked it. | retained-option | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Object | copy twelve | copy twelve | pass → fail |
| Evidence | dated letter, hand match | dated letter, hand match | pass (unchanged) |

**Why these senses matter**

- Object · [annotated copy](../../tables/entries/literary-marginalia.md) — The source link must identify the same physical volume.
- Evidence · [annotation hand](../../tables/entries/literary-marginalia.md) — Both elements support the attribution in the initial file.
- Context · [object match](../../tables/entries/object-provenance.md) — Evidence tied to another copy cannot identify the writer in this volume.

**Initial reading** · The linked letter supports a reading by this owner in the identified copy.

**Change one input** · The letter's shelfmark is corrected to copy twenty. Its handwriting evidence belongs with that copy.

**Unit identified by the record** · copy twelve → copy twenty. All other check inputs stay fixed.

**Revised reading** · The objection in copy twelve remains visible. Its attribution to the first owner is now unresolved.

Trace `pencil-reader-initial` (complete) → `pencil-reader-revised` (incomplete).

## Reading list

**Does the committee file establish that the library withdrew the book?**

The review file covers a classroom reading list. It contains a request and committee recommendation, without a final decision or an updated catalog record. The question concerns library access.

| Competing reading | Initially | After the change |
|---|---|---|
| The file establishes withdrawal from the library. | rejected | rejected |
| The review concerns an assignment and lacks a final library decision. | selected | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Object | classroom list | library collection | fail → pass |
| Evidence | request, recommendation | decision, catalog status | fail (unchanged) |

**Why these senses matter**

- Object · [selection policy scope](../../tables/entries/school-materials-review.md) — The scope of a decision must include the collection in question.
- Evidence · [materials disposition](../../tables/entries/school-materials-review.md) — The claim requires an authorized decision and evidence of implementation under this school's rule.
- Context · [curriculum](../../tables/entries/education-instruction-curriculum-learning-objective-educational-assessment.md) — An assigned text is part of a curriculum, while library availability is a separate institutional question.

**Initial reading** · The scope and the stage of this file both fall short of the withdrawal claim.

**Change one input** · The archivist locates the corresponding library review. It too contains only the request and a recommendation.

**Unit identified by the record** · classroom list → library collection. All other check inputs stay fixed.

**Revised reading** · The correct process is now in view. Preserve the unresolved status until the decision and catalog record are available.

Trace `reading-list-initial` (incomplete) → `reading-list-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
