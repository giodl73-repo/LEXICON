# Which part of the archive does this statement cover?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `read-the-finding-aid`

**For whom** · An archivist answering a question about a folder in a larger collection.

Identify the level or event described. Follow the identifiers that connect the requested records to that description. Require separate evidence for an attribute that can vary within the group.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Scope | Scope of the statement | matches | Scope needed for the answer | — |
| Chain | Links documented | covers every item in | Required links | — |

**Where to stop** · An archival description can be accurate at one level and silent at another. It does not settle access rights or ownership without the relevant records.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

**Try the same checks in another setting**

- [Does the caretaker's signed receipt show authority to lend the case?](#key-custodian)

## Blue cartons

**Do the blue cartons document one invoice series?**

The staff inventory describes storage by box number. It maps the invoices to two cartons and gives the same uninterrupted office filing sequence for both.

| Competing reading | Initially | After the change |
|---|---|---|
| The inventory's grouping itself follows the invoice activity. | rejected | selected |
| Its headings follow storage locations. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Scope | box | invoice activity | fail → pass |
| Chain | carton map, filing sequence | carton map, filing sequence | pass (unchanged) |

**Why these senses matter**

- Scope · [series basis](../../tables/entries/archival-series.md) — A storage label groups objects by location.
- Chain · [series container](../../tables/entries/archival-series.md) — Both links let a reader check the relationship independently of shelf order.
- Context · [original order](../../tables/entries/archival-provenance.md) — The former filing order can survive a change of container.

**Initial reading** · The supporting records suggest continuity. The headings themselves still describe boxes.

**Change one input** · The revised inventory groups the same mapped records under the invoicing function and retains the carton references.

**Scope of the statement** · box → invoice activity. All other check inputs stay fixed.

**Revised reading** · The grouping now expresses the activity while preserving retrieval by carton.

Trace `blue-cartons-initial` (incomplete) → `blue-cartons-revised` (complete).

## April folder

**Does the reference to April date the individual postcard?**

An item description linked to the postcard and its folder gives April as the inscription month. The folder covers the whole spring.

| Competing reading | Initially | After the change |
|---|---|---|
| The April note applies to the card. | selected | rejected |
| The date belongs to a larger group. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Scope | item | item | pass → fail |
| Chain | card link, folder link | card link, folder link | pass (unchanged) |

**Why these senses matter**

- Scope · [finding aid level](../../tables/entries/archival-description-level.md) — The question asks for an individual inscription.
- Chain · [archival parent](../../tables/entries/archival-description-level.md) — The reader must be able to locate the card under the matching folder.
- Context · [description inheritance](../../tables/entries/metadata-scope.md) — A property attached to a parent may need local corroboration.

**Initial reading** · The labeled item and the two links support the month on this card.

**Change one input** · A corrected indentation places April beside a subfolder containing several dated and undated cards.

**Scope of the statement** · item → subfolder. All other check inputs stay fixed.

**Revised reading** · The links still locate the card. The month now describes a group and cannot date this inscription.

Trace `april-folder-initial` (complete) → `april-folder-revised` (incomplete).

## Red notebooks

**Did the red notebooks arrive with the letters in June?**

A register gives a June accession number for the letters. A folder list places the notebooks in the same collection. The intake list mentions only letters.

| Competing reading | Initially | After the change |
|---|---|---|
| The June record includes both sets. | rejected | selected |
| The common collection leaves the notebooks' arrival unproved. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Scope | June accession | June accession | pass (unchanged) |
| Chain | letters | letters, notebooks | fail → pass |

**Why these senses matter**

- Scope · [accession code](../../tables/entries/archival-accession.md) — The date refers to an intake event.
- Chain · [accession scope](../../tables/entries/archival-accession.md) — The materials need to appear within the scope of that receipt.
- Context · [chain of custody](../../tables/entries/archival-provenance.md) — A later arrangement can conceal several changes of custody.

**Initial reading** · Only the letters are linked to the June intake.

**Change one input** · A numbered attachment to the receipt lists the red notebooks in the same delivery.

**Links documented** · letters → letters, notebooks. All other check inputs stay fixed.

**Revised reading** · The attachment links both sets to June. Their later folder arrangement remains a separate matter.

Trace `red-notebooks-initial` (incomplete) → `red-notebooks-revised` (complete).

## Key custodian

**Does the caretaker's signed receipt show authority to lend the case?**

The caretaker signed for the display case. The loan policy assigns decision authority separately. The file has a receipt and inventory number and lacks a delegation.

| Competing reading | Initially | After the change |
|---|---|---|
| The record establishes authority to lend. | rejected | rejected |
| The file lacks the delegation needed for this case. | selected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Scope | custody | loan authority | fail → pass |
| Chain | receipt, inventory | receipt, inventory, delegation | fail (unchanged) |

**Why these senses matter**

- Scope · [authority](../../tables/entries/organization-role-authority.md) — Receiving an object and deciding its use are different roles.
- Chain · [possession](../../tables/entries/possession-ownership-property-interest-agreement-contract-exchange-transaction.md) — Possession is evidenced by the receipt. It cannot supply the missing authorization.
- Context · [intake event](../../tables/entries/archival-accession.md) — An intake record can document a transfer into someone's care.

**Initial reading** · The file identifies a custodian. It supplies no lending mandate.

**Change one input** · A role description now lists loan decisions among the caretaker's duties. Policy still requires a signed delegation for this numbered case.

**Scope of the statement** · custody → loan authority. All other check inputs stay fixed.

**Revised reading** · The role now covers loans in general. The missing delegation still prevents the conclusion.

Trace `key-custodian-initial` (incomplete) → `key-custodian-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
