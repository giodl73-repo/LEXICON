# Who deserves this particular credit?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `credit-the-right-role`

**For whom** · A cataloger separating artistic decisions from payment, making and supervision.

Name the contribution at issue. Trace a named person to the relevant object or project stage. Look for work-specific evidence of the claimed role, then keep a separate credit line for each distinct contribution.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Work | Work identified in the record | matches | Work being credited | — |
| Role | Roles evidenced | includes | Credit requested | — |

**Where to stop** · This is a description of contributions. Ownership, contractual rights, artistic quality and recognition by a wider field need their own evidence.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Mural invoice

**Does the invoice establish that the workshop head painted the mural?**

A payment names the workshop head and the courtyard mural. A studio book gives her the design and supervision. Assistants received wages for the same week.

| Competing reading | Initially | After the change |
|---|---|---|
| The head applied paint to part of the mural. | unresolved | selected |
| The head’s role may have stopped at design and supervision. | retained-option | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Work | courtyard mural | courtyard mural | pass (unchanged) |
| Role | design, supervision | paint application | fail → pass |

**Why these senses matter**

- Work · [object identification](../../tables/entries/art-attribution.md) — The location ties the invoice to the project.
- Role · [workshop execution](../../tables/entries/workshop-production.md) — A financial payee can supervise the brushwork of others.
- Context · [authorship](../../tables/entries/creation-authorship-performance-interpretation-reception.md) — The name attached to a design need not identify every person who applied paint.

**Initial reading** · Credit design and supervision. Look for a task record before crediting execution.

**Change one input** · A daily log identifies the head as painting the two upper figures.

**Roles evidenced** · design, supervision → design, supervision, paint application. All other check inputs stay fixed.

**Revised reading** · Add execution of the upper figures. The new line leaves the hands responsible for the rest of the wall open.

Trace `mural-invoice-initial` (incomplete) → `mural-invoice-revised` (complete).

## Community banner

**Did residents choose the imagery on the neighborhood banner?**

Residents sewed a banner under a paid coordinator. The brief assigns image selection to the workshop. A photograph of a voting wall lacks its project caption.

| Competing reading | Initially | After the change |
|---|---|---|
| The community selected the imagery. | unresolved | selected |
| Residents assembled a design chosen elsewhere. | unresolved | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Work | **unknown** | neighborhood banner | unresolved → pass |
| Role | image selection | image selection | pass (unchanged) |

**Why these senses matter**

- Work · [artistic brief](../../tables/entries/art-commission.md) — The voting wall must belong to this commission.
- Role · [creative control](../../tables/entries/participatory-arts.md) — The photograph records a resident vote that controlled the design on its project.
- Context · [task](../../tables/entries/coordinated-work.md) — Sewing together and choosing the design allocate different parts of the work.

**Initial reading** · Credit participation in assembly. Locate the caption or minutes connecting the vote to this banner.

**Change one input** · The dated contact sheet identifies this banner and the binding workshop vote.

**Work identified in the record** · **unknown** → neighborhood banner. All other check inputs stay fixed.

**Revised reading** · Add shared control of image selection. The paid coordinator’s presence does not settle who controlled other decisions.

Trace `community-banner-initial` (incomplete) → `community-banner-revised` (complete).

## Model and cast

**Should the sculptor’s shop receive the casting credit on this bronze?**

The sculptor’s shop ledger labels a pour as a small study. The gallery catalog is for a larger outdoor bronze made from the same model.

| Competing reading | Initially | After the change |
|---|---|---|
| The sculptor’s shop cast the outdoor bronze. | unresolved | selected |
| The large pour may have been carried out by a separate foundry. | retained-option | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Work | small study | outdoor bronze | fail → pass |
| Role | casting | casting | pass (unchanged) |

**Why these senses matter**

- Work · [documentary pedigree](../../tables/entries/art-attribution.md) — Production evidence must follow the specific bronze.
- Role · [workshop execution](../../tables/entries/workshop-production.md) — The ledger describes the pour rather than merely a design.

**Initial reading** · Preserve the casting credit for the identified study only. Compare foundry order numbers before transferring it.

**Change one input** · An order number crosswalk identifies the ledger line as the outdoor bronze despite the abbreviated title.

**Work identified in the record** · small study → outdoor bronze. All other check inputs stay fixed.

**Revised reading** · Correct the object identification and credit the sculptor’s shop on the outdoor pour. Do not count the same ledger line again for the study.

Trace `model-and-cast-initial` (incomplete) → `model-and-cast-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
