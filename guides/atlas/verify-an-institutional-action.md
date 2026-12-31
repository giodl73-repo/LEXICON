# Which record shows that an institution acted?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `verify-an-institutional-action`

**For whom** · A secretary reconciling a committee's account with the decision record kept by another office.

Identify the act claimed, its scope and the procedure in force at the time. Find evidence for the act itself and for the conditions that give it effect. Record which office can resolve any remaining question.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Act | Actions or statuses evidenced in the record | includes | Act or status the claim requires | — |
| Conditions | Conditions established for this item | covers every item in | Conditions in the stated procedure | — |

**Where to stop** · The rules in these examples belong to fictional organizations. A real decision requires the institution's own instruments, records and review process.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Garden vote

**Can the society record adoption of the garden motion?**

The charter requires five present and a majority of votes cast. The meeting opened with six. The tally is three yes and one no. The clerk verifies the chair's presence but has no item-time quorum entry.

| Competing reading | Initially | After the change |
|---|---|---|
| The record establishes adoption under the charter. | unresolved | selected |
| The tally alone does not establish a quorum at the vote. | retained-option | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Act | majority | majority | pass (unchanged) |
| Conditions | chair | chair, quorum | fail → pass |

**Why these senses matter**

- Act · [motion result](../../tables/entries/meeting-quorum.md) — Three of the four recorded votes support the motion.
- Conditions · [quorum threshold](../../tables/entries/meeting-quorum.md) — The procedure requires the chair and five eligible members present when voting.
- Context · [constitutive norm](../../tables/entries/institution-constitutive-regulative-social-object-status-function-reified-relationship.md) — The local rule specifies when a tally counts as a collective act.

**Initial reading** · The votes favor the motion. The attendance condition remains unverified.

**Change one input** · The clerk finds an item-time roll showing five eligible members including the chair, with one abstention.

**Conditions established for this item** · chair → chair, quorum. All other check inputs stay fixed.

**Revised reading** · The roll and tally together satisfy the society's stated adoption rule.

Trace `garden-vote-initial` (incomplete) → `garden-vote-revised` (complete).

## Gallery program

**Does the file establish approval of a new gallery program?**

The standing schedule reserves new programs to the board. A committee recommends the program and the office prepares bookings. The minute book and schedule are current and refer to the same program year.

| Competing reading | Initially | After the change |
|---|---|---|
| The new program has board approval. | rejected | selected |
| The file shows preparation and recommendation only. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Act | recommendation, preparation | board approval | fail → pass |
| Conditions | current schedule, program year | current schedule, program year | pass (unchanged) |

**Why these senses matter**

- Act · [reserved matter](../../tables/entries/reserved-decisions.md) — The reserved program needs a recorded act of the board.
- Conditions · [delegated approval](../../tables/entries/reserved-decisions.md) — The schedule and period fix which powers apply.
- Context · [delegation](../../tables/entries/organization-role-authority.md) — Delegated tasks can cover implementation alone.

**Initial reading** · The committee record does not supply the reserved approval.

**Change one input** · The signed board resolution is located under the matching program identifier.

**Actions or statuses evidenced in the record** · recommendation, preparation → recommendation, preparation, board approval. All other check inputs stay fixed.

**Revised reading** · The file now documents the board's approval. The booking mandate remains limited to implementation.

Trace `gallery-program-initial` (incomplete) → `gallery-program-revised` (complete).

## Prize panel

**Does the record meet this panel's conflict procedure?**

A reviewer declared an affiliation before a prize item. The panel requires the declaration and absence from both discussion and vote. The first minute records absence throughout the item.

| Competing reading | Initially | After the change |
|---|---|---|
| All three procedural conditions are documented. | selected | rejected |
| The reviewer may have remained for one stage. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Act | declared | declared | pass (unchanged) |
| Conditions | left discussion, left vote | left discussion, left vote | pass → fail |

**Why these senses matter**

- Act · [interest disclosure](../../tables/entries/conflict-of-interest-management.md) — The register confirms disclosure of the affiliation.
- Conditions · [recusal scope](../../tables/entries/conflict-of-interest-management.md) — The panel requires absence during both phases.
- Context · [compliance](../../tables/entries/governance-obligation-compliance.md) — The conclusion concerns compliance with the stated procedure.

**Initial reading** · The first minute and declaration satisfy the panel's documentation rule.

**Change one input** · An approved correction shows that the reviewer stayed for discussion and left only for voting.

**Conditions established for this item** · left discussion, left vote → left vote. All other check inputs stay fixed.

**Revised reading** · The declaration stands. Participation in discussion falls outside this procedure, without establishing how any vote was influenced.

Trace `prize-panel-initial` (complete) → `prize-panel-revised` (incomplete).

## Archive shelf

**Does the calendar entry establish that the archive accepted the project series?**

The calendar says transfer scheduled. A series identifier is present but the closure record is missing. The registry requires a matched series, closure evidence and an archive receipt.

| Competing reading | Initially | After the change |
|---|---|---|
| The calendar establishes completed acceptance. | rejected | rejected |
| The schedule and transfer evidence are incomplete. | selected | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Act | scheduled | received | fail (unchanged) |
| Conditions | series | series, closure | fail → pass |

**Why these senses matter**

- Act · [disposition evidence](../../tables/entries/records-disposition.md) — A planned action is distinct from acceptance by the archive.
- Conditions · [retention trigger](../../tables/entries/records-disposition.md) — Closure determines which transfer cycle the calendar describes.
- Context · [chain of custody](../../tables/entries/archival-provenance.md) — A receipt documents the change in custody that the claim asserts.

**Initial reading** · Neither closure nor receipt is established by the calendar entry.

**Change one input** · A project register confirms the closure date for the same series. It contains no receiving acknowledgment.

**Conditions established for this item** · series → series, closure. All other check inputs stay fixed.

**Revised reading** · The scheduled cycle can now be checked. The transfer itself remains unconfirmed.

Trace `archive-shelf-initial` (incomplete) → `archive-shelf-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
