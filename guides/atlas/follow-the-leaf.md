# Does this leaf belong here?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `follow-the-leaf`

**For whom** · A rare-book librarian checking a volume after rebinding.

Choose the physical unit and locate its neighbors. Compare the marks expected at the join with the surviving evidence. Keep compatibility, sequence and membership separate.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Unit | Level documented | matches | Level required | — |
| Marks | Features checked | covers every item in | Features needed for the proposed join | — |

**Where to stop** · Marks can be copied, omitted or displaced. An apparent match can locate a plausible join without proving an original binding.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Does an inventory stamp put this card in the artist's original set?](#drawer-stamp)

## Unsigned leaves

**Can the librarian confirm that the eight-leaf gathering is intact?**

A shelf card identifies gathering D. Four signed leaves survive. The inspection calls for a complete count and a check of the four fold pairs. Only the pairs have been noted.

| Competing reading | Initially | After the change |
|---|---|---|
| Both physical checks are on file. | rejected | selected |
| The signed run still lacks a full count record. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Unit | gathering D | gathering D | pass (unchanged) |
| Marks | fold check | fold check, leaf count | fail → pass |

**Why these senses matter**

- Unit · [gathering unit](../../tables/entries/gathering-collation.md) — The evidence must refer to this unit of the copy.
- Marks · [conjugate leaf](../../tables/entries/gathering-collation.md) — A signature count alone cannot cover the unsigned leaves.
- Context · [collection completeness](../../tables/entries/collection-identity-membership-arrangement-completeness.md) — Completeness is judged against an expected set.

**Initial reading** · The pairing note helps. The required count is missing.

**Change one input** · A second worksheet counts eight leaves and confirms all four pairs intact.

**Features checked** · fold check → fold check, leaf count. All other check inputs stay fixed.

**Revised reading** · The gathering passes both checks. The next gathering still needs its own inspection.

Trace `unsigned-leaves-initial` (incomplete) → `unsigned-leaves-revised` (complete).

## Footer sail

**Does the footer support placing G immediately after F?**

The manuscript uses catchwords between gatherings. The last leaf of F has a footer matching the start of G. Both readings are clear.

| Competing reading | Initially | After the change |
|---|---|---|
| The footer supports the join between gatherings. | selected | rejected |
| The footer anticipates a page within F. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Unit | gathering end | gathering end | pass → fail |
| Marks | clear footer, matching start | clear footer, matching start | pass (unchanged) |

**Why these senses matter**

- Unit · [catchword site](../../tables/entries/catchword.md) — The convention predicts a join only at the boundary.
- Marks · [catchword match](../../tables/entries/catchword.md) — Both sides of the proposed join must survive.
- Context · [original order](../../tables/entries/archival-provenance.md) — Rebinding can obscure a volume's earlier order.

**Initial reading** · The matching text supports adjacency under this manuscript's convention.

**Change one input** · A pagination check identifies the photographed footer as one on an internal page of F.

**Level documented** · gathering end → internal page. All other check inputs stay fixed.

**Revised reading** · The words match by coincidence or a different practice. The image cannot support this gathering join.

Trace `footer-sail-initial` (complete) → `footer-sail-revised` (incomplete).

## Twin pots

**Do the pot marks justify comparing the two leaves as candidates for one mold?**

Both records reconstruct a full sheet. One tracing shows the outline and the other also preserves the chain lines. The project requires both comparisons.

| Competing reading | Initially | After the change |
|---|---|---|
| The comparison has its required features. | rejected | selected |
| A wire comparison remains missing. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Unit | whole sheet | whole sheet | pass (unchanged) |
| Marks | outline | outline, chain positions | fail → pass |

**Why these senses matter**

- Unit · [paper sheet](../../tables/entries/paper-watermark.md) — A folded fragment could put the mark on a misleading edge.
- Marks · [wire pattern](../../tables/entries/paper-watermark.md) — The chain positions distinguish pots of similar shape.
- Context · [recorded date](../../tables/entries/contested-dating.md) — The time of the material and the time of writing can differ.

**Initial reading** · The outlines can be compared. The chain positions cannot yet be checked on both.

**Change one input** · A transmitted-light image restores the missing wire context and the corresponding lines agree.

**Features checked** · outline → outline, chain positions. All other check inputs stay fixed.

**Revised reading** · The candidate comparison is now supported. Exact origin and manufacture date remain open.

Trace `twin-pots-initial` (incomplete) → `twin-pots-revised` (complete).

## Drawer stamp

**Does an inventory stamp put this card in the artist's original set?**

The archive stamp identifies a drawer. Admission to the original set requires a card-level number in the artist's register and a matching title. The title matches.

| Competing reading | Initially | After the change |
|---|---|---|
| The stamp and register establish membership. | rejected | rejected |
| The stamp still lacks a link to the artist's register. | selected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Unit | drawer | card | fail → pass |
| Marks | title | title, register number | fail (unchanged) |

**Why these senses matter**

- Unit · [identifier](../../tables/entries/identity-naming-classification-versioning.md) — An identifier belongs to the unit it labels.
- Marks · [membership rule](../../tables/entries/collection-identity-membership-arrangement-completeness.md) — The set definition requires both the title and an original number.
- Context · [gathering unit](../../tables/entries/gathering-collation.md) — A physical group can have its own identifier while leaving individual members unnamed.

**Initial reading** · The drawer label cannot stand for a card number. The register link is missing.

**Change one input** · A sharper image shows that the stamp is a modern card-level inventory mark.

**Level documented** · drawer → card. All other check inputs stay fixed.

**Revised reading** · The unit is now right. A modern number still cannot establish membership in the original set.

Trace `drawer-stamp-initial` (incomplete) → `drawer-stamp-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
