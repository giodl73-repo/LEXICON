# Which life does the record describe?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `follow-the-person`

**For whom** · A historian assembling a family history or a collective biography.

Fix the kind of subject being counted. Require identifying links and evidence for the role the account gives that subject. Let a missing link stay open even when the story reads smoothly.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Subject | Subject identified | matches | Subject needed | — |
| Links | Links supplied by the sources | covers every item in | Links required for the inference | — |

**Where to stop** · These comparisons concern synthetic historical records. They establish neither the private identity of a living person nor a legal status.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Does the register count individual residents on the census date?](#resident-roll)

## Two ellen

**Does the dock register connect the younger Ellen to the recorded parent?**

Two cousins share the name Ellen. The dock register gives the younger one's trade. The curator requires both a trade match and a relationship statement naming the identified person.

| Competing reading | Initially | After the change |
|---|---|---|
| The link meets the curator's evidence rule. | rejected | selected |
| A namesake remains possible. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Subject | younger Ellen | younger Ellen | pass (unchanged) |
| Links | trade match | trade match, parent statement | fail → pass |

**Why these senses matter**

- Subject · [genealogical candidate](../../tables/entries/genealogical-linkage.md) — The age and trade anchor the proposed person.
- Links · [family relation record](../../tables/entries/genealogical-linkage.md) — A trade can distinguish the cousins without establishing parentage.
- Context · [pedigree](../../tables/entries/descent-kinship-pedigree-genealogy.md) — An uncertain link can affect several branches in a pedigree.

**Initial reading** · The trade helps identify the candidate. The register supplies no parent statement.

**Change one input** · A signed supplement gives the same trade and age and names the parent of that Ellen.

**Links supplied by the sources** · trade match → trade match, parent statement. All other check inputs stay fixed.

**Revised reading** · The evidence now supports the specific link under review. Other bearers of the name remain separate.

Trace `two-ellen-initial` (incomplete) → `two-ellen-revised` (complete).

## Eight chairs

**Can the society report the number of distinct chairs from its table?**

The table has one row for each of six people. Stable identifiers and all eight appointment records are linked. The society asks for a count of individuals.

| Competing reading | Initially | After the change |
|---|---|---|
| Row count gives the number of chairs as people. | selected | rejected |
| Rows count terms of office. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Subject | person | person | pass → fail |
| Links | identifiers, appointments | identifiers, appointments | pass (unchanged) |

**Why these senses matter**

- Subject · [career unit](../../tables/entries/prosopography.md) — The intended unit is an individual.
- Links · [person concordance](../../tables/entries/prosopography.md) — The links allow repeat terms to be checked.
- Context · [social group](../../tables/entries/person-individual-social-actor-group-community-society.md) — A group can persist while its members serve repeatedly.

**Initial reading** · The table supports six distinct chairs across eight terms.

**Change one input** · The export now has one row per appointment with the same links attached.

**Subject identified** · person → appointment. All other check inputs stay fixed.

**Revised reading** · Eight rows count terms. Use the person identifiers to recover the six chairs.

Trace `eight-chairs-initial` (complete) → `eight-chairs-revised` (incomplete).

## Apprentice note

**Did the apprentice describe the fair as a turning point that season?**

The notebook contains a sentence calling the fair decisive. It appears in the apprentice's hand. Only the date of the original page is known.

| Competing reading | Initially | After the change |
|---|---|---|
| The judgment belongs to the apprentice that season. | unresolved | selected |
| The apprentice added it much later. | unresolved | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Subject | apprentice | apprentice | pass (unchanged) |
| Links | page date | page date, dated wording | fail → pass |

**Why these senses matter**

- Subject · [remembering self](../../tables/entries/life-writing.md) — The hand identifies the writer of the judgment.
- Links · [event self](../../tables/entries/life-writing.md) — The sentence could be a later addition by the same person.
- Context · [retrospective addition](../../tables/entries/diary-inscription.md) — An annotation can postdate the leaf it occupies.

**Initial reading** · The writer fits. The page date cannot settle when the sentence was added.

**Change one input** · A dated copy from the same season already includes the sentence in the apprentice's account.

**Links supplied by the sources** · page date → page date, dated wording. All other check inputs stay fixed.

**Revised reading** · The copy shows that the judgment was already in circulation that season. It cannot supply the exact day the apprentice wrote it.

Trace `apprentice-note-initial` (incomplete) → `apprentice-note-revised` (complete).

## Resident roll

**Does the register count individual residents on the census date?**

The housing register records occupied addresses and checks the census date. It has no evidence of which occupants usually live there. A profile claims a count of individual residents.

| Competing reading | Initially | After the change |
|---|---|---|
| The register meets the resident definition. | rejected | rejected |
| The register lacks a person-level residence link. | selected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Subject | address | individual | fail → pass |
| Links | census date | census date, usual home | fail (unchanged) |

**Why these senses matter**

- Subject · [individual](../../tables/entries/person-individual-social-actor-group-community-society.md) — One dwelling can contain several people.
- Links · [residency](../../tables/entries/citizenship-nationality-residency-membership-political-status.md) — Presence at a date cannot establish this project's usual-home criterion.
- Context · [career unit](../../tables/entries/prosopography.md) — The unit of a roster controls how to interpret its count.

**Initial reading** · The register has neither an individual unit nor the required home evidence.

**Change one input** · Staff transcribe one row for each visitor and resident named at the address, keeping the same date.

**Subject identified** · address → individual. All other check inputs stay fixed.

**Revised reading** · People can now be counted individually. Their usual residence remains unresolved.

Trace `resident-roll-initial` (incomplete) → `resident-roll-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
