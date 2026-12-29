# Does this record establish the status of the text?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `follow-the-bill`

**For whom** · A legislative librarian preparing an annotated history of a measure.

Fix the version and the date of interest. Identify which recorded actions can establish the claimed status. Follow amendments into the text actually considered and check later time provisions.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Version | Object identified in the record | matches | Object whose status is claimed | — |
| Act | Events shown for that object | includes | Event needed for this status | — |

**Where to stop** · The test uses the process described in the file. A positive result cannot resolve application to a person's conduct.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Clause seven

**Can the editor put the new reporting date into clause seven?**

Proposal 18 replaces August with October in print B. The journal index says it was filed and called. The house requires recorded adoption before incorporation.

| Competing reading | Initially | After the change |
|---|---|---|
| The date belongs in print B as amended. | unresolved | selected |
| The item may only have reached debate. | retained-option | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Version | print B | print B | pass (unchanged) |
| Act | filed, called | adopted | fail → pass |

**Why these senses matter**

- Version · [amendment target](../../tables/entries/legislative-amendment.md) — The text bearing the clause number must match the motion.
- Act · [amendment disposition](../../tables/entries/legislative-amendment.md) — Calling the item opens debate under this procedure.
- Context · [textual revision](../../tables/entries/document-revision-lineage.md) — The proposed substitution changes the words of the clause.

**Initial reading** · Keep October in the proposal history pending a disposition.

**Change one input** · The missing journal leaf records adoption of proposal 18 without further change.

**Events shown for that object** · filed, called → filed, called, adopted. All other check inputs stay fixed.

**Revised reading** · Enter October in the house text. The other chamber's decision remains separate.

Trace `clause-seven-initial` (incomplete) → `clause-seven-revised` (complete).

## Annex b

**Did the two chambers accept the same ferry schedule?**

The first chamber accepted the blue annex. The second clerk's digest reports concurrence in blue. Under this charter both chambers must approve the identical annex.

| Competing reading | Initially | After the change |
|---|---|---|
| The two approvals establish a common schedule. | selected | rejected |
| A different annex may have been accepted in the second chamber. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Version | blue annex | blue annex | pass → fail |
| Act | second chamber concurrence | second chamber concurrence | pass (unchanged) |

**Why these senses matter**

- Version · [common text](../../tables/entries/bicameral-agreement.md) — The first approval fixes the comparison text.
- Act · [concurrence record](../../tables/entries/bicameral-agreement.md) — An accepted annex needs an affirmative second decision.
- Context · [formal competence](../../tables/entries/institutional-comparison.md) — Both bodies have authority over the schedule in this charter.

**Initial reading** · The digest supports agreement on blue, subject to its identification of the print.

**Change one input** · The signed second record identifies green, which omits the island stop. It records the same affirmative decision.

**Object identified in the record** · blue annex → green annex. All other check inputs stay fixed.

**Revised reading** · The votes now concern different annexes. Return the discrepancy to the history of negotiations.

Trace `annex-b-initial` (complete) → `annex-b-revised` (incomplete).

## Pier pilot

**Can the register mark the pier pilot as expired on review day?**

The index assigns 1 July to the pilot. The excerpt says a review must be delivered by then. The register requires an express cessation event to mark expiry.

| Competing reading | Initially | After the change |
|---|---|---|
| The entry supports closing the pilot on 1 July. | rejected | rejected |
| The available words specify only a review. | selected | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Version | pier pilot | pier pilot | pass → fail |
| Act | review due | cessation on 1 July | fail (unchanged) |

**Why these senses matter**

- Version · [sunset scope](../../tables/entries/legislative-sunset.md) — The pilot is the particular program being indexed.
- Act · [expiry trigger](../../tables/entries/legislative-sunset.md) — An obligation to report lacks the consequence required for expiry.
- Context · [deontic obligation](../../tables/entries/deontic-obligation-permission-prohibition-optionality-waiver-exemption.md) — The named reviewer owes a report on the scheduled day.

**Initial reading** · Leave expiry unconfirmed. A review date by itself establishes a duty.

**Change one input** · A corrected heading assigns the review line to harbor grants, a different program.

**Object identified in the record** · pier pilot → harbor grants. All other check inputs stay fixed.

**Revised reading** · Even the review date now belongs elsewhere. The pilot needs its own provision and date.

Trace `pier-pilot-initial` (incomplete) → `pier-pilot-revised` (incomplete).

## Suspension power

**Did the fictional licensing office gain a new power to suspend permits?**

The enabling rule allows suspension on notice after an amendment comes into force. A binder names the correct rule and records adoption, with the commencement entry blank.

| Competing reading | Initially | After the change |
|---|---|---|
| The office can invoke the amendment under the supplied rule. | unresolved | selected |
| The change in power may still await commencement. | retained-option | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Version | suspension amendment | suspension amendment | pass (unchanged) |
| Act | adopted | in force | fail → pass |

**Why these senses matter**

- Version · [hohfeld power](../../tables/entries/hohfeldian-incidents-claim-liberty-power-immunity.md) — The office would acquire the ability to alter a permit holder's position.
- Act · [operative validity](../../tables/entries/force.md) — Operative force is the condition for exercising that power.
- Context · [expiry trigger](../../tables/entries/legislative-sunset.md) — A temporal trigger can govern the end or the start of authority. The relevant trigger here is commencement.

**Initial reading** · The text supports future authority. Its operation on the review date remains open.

**Change one input** · An authenticated register supplies a commencement entry dated before the review.

**Events shown for that object** · adopted → adopted, in force. All other check inputs stay fixed.

**Revised reading** · The time condition for the office's power is met. The facts of any suspension and notice still need review.

Trace `suspension-power-initial` (incomplete) → `suspension-power-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
