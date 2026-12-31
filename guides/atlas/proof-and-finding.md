# Has the stated proof requirement been met?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `proof-and-finding`

**For whom** · A moot panel secretary preparing a finding sheet.

Write the proposition and identify who carries which burden at this stage. Copy the applicable evidentiary requirement. Compare the panel's actual recorded treatment with that requirement and preserve any gap in the record.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Allocation | Responsibility used by the panel | matches | Responsibility under the exercise | — |
| Showing | Elements of the recorded showing | covers every item in | Elements demanded at this stage | — |

**Where to stop** · The comparisons check the panel's account of its work. They cannot independently weigh testimony or set a standard for a real proceeding.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Coat ticket

**May the panel hear the claim for a missing coat?**

The moot rule requires the claimant to produce a dated check ticket. The clerk records the claimant's ticket number but omits the date.

| Competing reading | Initially | After the change |
|---|---|---|
| The production requirement is satisfied. | rejected | selected |
| The clerk has documented only part of the showing. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Allocation | claimant produces | claimant produces | pass (unchanged) |
| Showing | ticket | ticket, date | fail → pass |

**Why these senses matter**

- Allocation · [production burden](../../tables/entries/proof-burden.md) — The clerk tests the claimant's production obligation.
- Showing · [unmet burden](../../tables/entries/proof-burden.md) — The absence of a required element matters at intake.
- Context · [evidence item](../../tables/entries/claim-evidence.md) — The ticket is evidence of a particular deposit.

**Initial reading** · The entry alone cannot establish the required showing.

**Change one input** · A duplicate scan supplies the date on that ticket.

**Elements of the recorded showing** · ticket → ticket, date. All other check inputs stay fixed.

**Revised reading** · Send the claim to the panel. Entitlement to compensation remains undecided.

Trace `coat-ticket-initial` (incomplete) → `coat-ticket-revised` (complete).

## Folded banner

**Did the board record the finding required for late delivery?**

The practice charter puts the risk on the organizer and asks whether delay is more likely than timely delivery. The signed minutes expressly prefer delay.

| Competing reading | Initially | After the change |
|---|---|---|
| The record meets the charter test. | selected | rejected |
| The minutes may stop at mere possibility. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Allocation | organizer bears risk | organizer bears risk | pass (unchanged) |
| Showing | delay plausible, delay preferred | delay preferred | pass → fail |

**Why these senses matter**

- Allocation · [issue specific standard](../../tables/entries/evidentiary-standard.md) — The issue concerns delay under the organizer's claim.
- Showing · [relative likelihood finding](../../tables/entries/evidentiary-standard.md) — A comparison between accounts is required.
- Context · [belief](../../tables/entries/knowledge-belief-justification-doubt-ignorance-understanding.md) — Believing delay possible would be weaker than the prescribed finding.

**Initial reading** · The stated comparison meets the exercise standard.

**Change one input** · An approved correction removes the preference and records that both accounts are plausible.

**Elements of the recorded showing** · delay plausible, delay preferred → delay plausible. All other check inputs stay fixed.

**Revised reading** · The minutes no longer support the required comparison. Return the question to the panel.

Trace `folded-banner-initial` (complete) → `folded-banner-revised` (incomplete).

## Returned invitation

**Has the host answered the presumption of receipt?**

After a logged dispatch, a moot rule requires the host to show a returned envelope bearing the invitation number. The response lists a return but the exhibit index is unreadable.

| Competing reading | Initially | After the change |
|---|---|---|
| The host has answered the presumption. | unresolved | selected |
| The return may concern another invitation. | retained-option | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Allocation | host responds | host responds | pass (unchanged) |
| Showing | **unknown** | return, matching number | unresolved → pass |

**Why these senses matter**

- Allocation · [responsive production](../../tables/entries/rebuttable-presumption.md) — Dispatch puts the next production task on the host.
- Showing · [presumption effect](../../tables/entries/rebuttable-presumption.md) — Only a matched return ends the shortcut in this exercise.
- Context · [undercutting defeater](../../tables/entries/counterexamples-defeaters.md) — A return can undermine the link from dispatch to receipt.

**Initial reading** · Reserve the question until the exhibit can be identified.

**Change one input** · The original exhibit shows both the return stamp and matching number.

**Elements of the recorded showing** · **unknown** → return, matching number. All other check inputs stay fixed.

**Revised reading** · The presumption ceases to settle receipt. The final burden remains where the rule placed it.

Trace `returned-invitation-initial` (incomplete) → `returned-invitation-revised` (complete).

## Bell explanation

**Is the report justified in using the bell as a premise?**

The exercise assigns the reporter a duty to document the bell with a dated recording and independent timing log. The editor charges the critic with disproving it. The file contains a dated recording alone.

| Competing reading | Initially | After the change |
|---|---|---|
| The report satisfies the stated rule for accepting this premise. | rejected | rejected |
| The bell remains a contested starting point. | selected | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Allocation | critic must disprove bell | reporter must document bell | fail (unchanged) |
| Showing | dated recording | dated recording, timing log | fail → pass |

**Why these senses matter**

- Allocation · [premise](../../tables/entries/statement-proposition-premise-conclusion-argument.md) — The argument starts from the occurrence of the bell.
- Showing · [epistemic justification](../../tables/entries/knowledge-belief-justification-doubt-ignorance-understanding.md) — The exercise specifies the support required for this belief.
- Context · [persuasion burden](../../tables/entries/proof-burden.md) — A failure of persuasion has been charged to the wrong participant.

**Initial reading** · The editor reversed the responsibility and the file lacks corroboration.

**Change one input** · The station supplies its independent timing log.

**Elements of the recorded showing** · dated recording → dated recording, timing log. All other check inputs stay fixed.

**Revised reading** · The evidence list is complete. Correct the editor's allocation before accepting the review as compliant.

Trace `bell-explanation-initial` (incomplete) → `bell-explanation-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
