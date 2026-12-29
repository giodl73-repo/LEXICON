# What can this feature of the manuscript identify?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `inspect-the-document`

**For whom** · A cataloger deciding how much to attribute to a mark on a document.

Name the thing a mark could identify. Compare its diagnostic features with a known example. Check for the additional record needed to move from a visual match to a claim about a person or act.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Target | Object identified by the evidence | matches | Target of the proposed attribution | — |
| Support | Evidence present | covers every item in | Evidence required | — |

**Where to stop** · These checks describe evidence for a catalog entry. They give no certification of authenticity, legal force or permission to reproduce a document.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Does a reading-room pass permit publication under this archive's stated rule?](#permission-slip)

## Ribbon end

**Can the catalog associate this office seal with grant six?**

The impression names the harbor office. An inventory for grant six describes a red ribbon. The archive requires a matching cord break as well as the inventory.

| Competing reading | Initially | After the change |
|---|---|---|
| The recorded attachment test is satisfied. | rejected | selected |
| The office name and ribbon alone are insufficient. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Target | harbor office | harbor office | pass (unchanged) |
| Support | inventory | inventory, cord break | fail → pass |

**Why these senses matter**

- Target · [seal owner](../../tables/entries/document-seal.md) — The identified office must match the grant.
- Support · [seal attachment](../../tables/entries/document-seal.md) — Several grants use a similar ribbon.
- Context · [object match](../../tables/entries/object-provenance.md) — Matching an object to an earlier description needs distinguishing features.

**Initial reading** · The seal is compatible with the grant. The attachment evidence is partial.

**Change one input** · An earlier photograph documents the matching break on this ribbon and grant.

**Evidence present** · inventory → inventory, cord break. All other check inputs stay fixed.

**Revised reading** · The recorded association now meets the catalog rule. The photograph cannot identify the person who sealed it.

Trace `ribbon-end-initial` (incomplete) → `ribbon-end-revised` (complete).

## Looped tail

**Does the comparison support reading the loop as the clerk's final letter?**

A loop appears at the end of a surname. A cataloger records a clear parallel in the same clerk's work and the same position within a word.

| Competing reading | Initially | After the change |
|---|---|---|
| The comparison is local to this clerk. | selected | rejected |
| The comparison uses a different hand. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Target | same clerk | same clerk | pass → fail |
| Support | clear parallel, final position | clear parallel, final position | pass (unchanged) |

**Why these senses matter**

- Target · [scribal shape](../../tables/entries/historical-letterform.md) — The clerk's own alphabet is the test set.
- Support · [comparison alphabet](../../tables/entries/historical-letterform.md) — Both the shape and its position contribute to the comparison.
- Context · [attested reading](../../tables/entries/textual-variant.md) — A claim about the attested spelling requires a supported reading.

**Initial reading** · The comparison supports the proposed letter in this hand.

**Change one input** · A revised hand list assigns the comparison page to another clerk.

**Object identified by the evidence** · same clerk → other clerk. All other check inputs stay fixed.

**Revised reading** · The shape remains a possible analogy. The within-hand test has lost its example.

Trace `looped-tail-initial` (complete) → `looped-tail-revised` (incomplete).

## New quire

**Can the editor compare two ordinary text samples across the quire break?**

The project requires body text on both sides with two recurring joins. A page image shows a heading beside the first body passage. Only one join is legible.

| Competing reading | Initially | After the change |
|---|---|---|
| The pair meets the comparison standard. | rejected | rejected |
| The samples are still insufficient. | selected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Target | heading and body | two body samples | fail → pass |
| Support | first join | first join, second join | fail (unchanged) |

**Why these senses matter**

- Target · [hand sample](../../tables/entries/scribal-hand.md) — Headings can differ in formality from continuous writing.
- Support · [joining habit](../../tables/entries/scribal-hand.md) — One join cannot provide the two-feature comparison.
- Context · [authorship](../../tables/entries/creation-authorship-performance-interpretation-reception.md) — A copyist may reproduce wording composed by another person.

**Initial reading** · The task and the number of joins both fall short.

**Change one input** · A new crop replaces the heading with the neighboring body passage. The second join is still obscured.

**Object identified by the evidence** · heading and body → two body samples. All other check inputs stay fixed.

**Revised reading** · The writing tasks now match. The missing join keeps the attribution open.

Trace `new-quire-initial` (incomplete) → `new-quire-revised` (incomplete).

## Permission slip

**Does a reading-room pass permit publication under this archive's stated rule?**

The archive issues a pass to consult an album. Its local publication rule requires a separate grant covering use in print, with an album number and a publication mark.

| Competing reading | Initially | After the change |
|---|---|---|
| The pass satisfies the stated publication condition. | rejected | rejected |
| The evidence falls short of permission to print. | selected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Target | consultation | publication | fail (unchanged) |
| Support | album number | album number, publication mark | fail → pass |

**Why these senses matter**

- Target · [permission](../../tables/entries/access-permission-authorization-entitlement.md) — Access to the album covers the act named on the pass.
- Support · [deontic permission](../../tables/entries/deontic-obligation-permission-prohibition-optionality-waiver-exemption.md) — The local rule requires express permission for this act.
- Context · [sealing act](../../tables/entries/document-seal.md) — Evidence that an office authorized one act need not cover another.

**Initial reading** · The pass supports consultation only. The publication mark is absent.

**Change one input** · A publication mark is found in the margin, but the operative wording still grants consultation only.

**Evidence present** · album number → album number, publication mark. All other check inputs stay fixed.

**Revised reading** · The mark is now present. The conflict over scope requires clarification from the archive.

Trace `permission-slip-initial` (incomplete) → `permission-slip-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
