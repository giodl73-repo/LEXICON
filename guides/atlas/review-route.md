# What may this reviewing body decide on the supplied file?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `review-route`

**For whom** · A volunteer summarizing a fictional tribunal's docket.

Identify the specific party, issue or earlier disposition under consideration. Match the target to the review rule. Read the record for exclusions that stop the requested step, treating a missing report as an open question.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Object | Subject of the request | matches | Subject covered by the rule | — |
| Bars | Recorded circumstances | shares nothing with | Circumstances defeating this step | — |

**Where to stop** · Passing these gates permits one procedural step. The merits and the availability of further remedies remain separate.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Unused studio

**Can Mira ask the panel to restore the studio booking?**

The charter admits the affected booker if restoration can still help. Mira lost her booked evening to a cancellation. The studio diary reports the evening is still available.

| Competing reading | Initially | After the change |
|---|---|---|
| Mira can seek restoration. | selected | rejected |
| The panel may be unable to address the loss through this request. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Object | affected booker | affected booker | pass (unchanged) |
| Bars | slot available | slot elapsed, restoration impossible | pass → fail |

**Why these senses matter**

- Object · [party seeking relief](../../tables/entries/legal-standing.md) — Mira held the booking that was cancelled.
- Bars · [redressability](../../tables/entries/legal-standing.md) — Restoration can help only while the slot can be used.
- Context · [subject matter jurisdiction](../../tables/entries/jurisdiction-venue.md) — The panel is stipulated to hear booking disputes.

**Initial reading** · Admit the request under the stated rule. The cancellation's validity is open.

**Change one input** · The corrected diary dates the slot to last week.

**Recorded circumstances** · slot available → slot elapsed. All other check inputs stay fixed.

**Revised reading** · Restoration no longer satisfies this rule. A different remedy would need a separate assessment.

Trace `unused-studio-initial` (complete) → `unused-studio-revised` (incomplete).

## Numbered photo

**Can the panel consult exhibit nine in its ordinary review?**

Review covers designated exhibits already lodged below and excludes unresolved omissions. A brief cites nine. The filing sheet lists nine as designated and omitted.

| Competing reading | Initially | After the change |
|---|---|---|
| The panel can consult the exhibit directly. | rejected | selected |
| The record needs settlement first. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Object | designated exhibit | designated exhibit | pass (unchanged) |
| Bars | unresolved omission | new material, unresolved omission | fail → pass |

**Why these senses matter**

- Object · [record designation](../../tables/entries/appeal-record.md) — Designation brings this item within the requested category.
- Bars · [record omission](../../tables/entries/appeal-record.md) — A reference alone cannot supply the missing photograph.
- Context · [record](../../tables/entries/information-data-signal-noise.md) — The entry and the object it indexes have different roles.

**Initial reading** · Seek settlement of the omission before relying on the image.

**Change one input** · The clerk certifies a corrected bundle containing the original exhibit.

**Recorded circumstances** · unresolved omission → certified correction. All other check inputs stay fixed.

**Revised reading** · The image is available under the record rule. Its interpretation remains contested.

Trace `numbered-photo-initial` (incomplete) → `numbered-photo-revised` (complete).

## Closing hour

**Can the board independently read the closing clause?**

Under the training rules an interpretation gets fresh review unless expressly reserved to the examiner. The appeal asks what the clause means. No reservation appears in the complete charter.

| Competing reading | Initially | After the change |
|---|---|---|
| The board can interpret it afresh. | selected | rejected |
| The issue may belong to the examiner alone. | rejected | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Object | interpretation | interpretation | pass → fail |
| Bars | none found | express reservation | pass (unchanged) |

**Why these senses matter**

- Object · [reviewed determination](../../tables/entries/standard-of-review.md) — The appeal targets the meaning of the words.
- Bars · [independent reconsideration](../../tables/entries/standard-of-review.md) — The charter defines the exception to fresh consideration.
- Context · [formal competence](../../tables/entries/institutional-comparison.md) — The assignment of decision authority controls this step.

**Initial reading** · Proceed to independent interpretation under the exercise rule.

**Change one input** · An amended appeal accepts the wording and challenges only the hour shown on a clock.

**Subject of the request** · interpretation → finding of time. All other check inputs stay fixed.

**Revised reading** · Fresh interpretation no longer answers the appeal. Apply the separate rule for factual findings.

Trace `closing-hour-initial` (complete) → `closing-hour-revised` (incomplete).

## April rent

**Does the moot rule foreclose the April demand?**

The same parties return after a final order. The rule forecloses a repeated monthly demand unless reserved. The old caption says March and the reservation page is missing.

| Competing reading | Initially | After the change |
|---|---|---|
| The new April demand is foreclosed. | rejected | unresolved |
| The old caption identifies a different month. | selected | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Object | March rent | April rent | fail → pass |
| Bars | **unknown** | express reservation | unresolved (unchanged) |

**Why these senses matter**

- Object · [claim identity](../../tables/entries/claim-preclusion.md) — The monthly obligation identifies the demand here.
- Bars · [preclusion exception](../../tables/entries/claim-preclusion.md) — The surviving pages cannot establish the absence of an exception.
- Context · [legal judgment](../../tables/entries/law-legal-rule-precedent-judgment-remedy-enforcement.md) — A final order is the source of the claimed restriction.

**Initial reading** · The caption points away from a repeat and the exception remains unchecked.

**Change one input** · A certified correction identifies April as the month actually decided.

**Subject of the request** · March rent → April rent. All other check inputs stay fixed.

**Revised reading** · The demand now matches. With the reservation page missing, preclusion remains unresolved.

Trace `april-rent-initial` (incomplete) → `april-rent-revised` (incomplete).

## Written account

**May the board require an explanation under the earlier order?**

The order requires a written account from the named custodian unless a discharge is filed. A later clerk requests an account from the custodian. The register lists a discharge.

| Competing reading | Initially | After the change |
|---|---|---|
| The explanation is still due under the order. | rejected | selected |
| The discharge ended this obligation. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Object | named custodian | named custodian | pass (unchanged) |
| Bars | discharge filed | discharge filed | fail → pass |

**Why these senses matter**

- Object · [legal judgment](../../tables/entries/law-legal-rule-precedent-judgment-remedy-enforcement.md) — The order identifies the person subject to the direction.
- Bars · [answerability](../../tables/entries/responsibility-answerability-blame-liability-excuse.md) — The demand concerns answering for the funds entrusted to that person.
- Context · [earlier disposition](../../tables/entries/claim-preclusion.md) — The operative wording of the earlier outcome supplies the starting point.

**Initial reading** · The registered discharge blocks the demand under this rule.

**Change one input** · Inspection shows an unsigned draft misindexed as a filing. The register is otherwise complete.

**Recorded circumstances** · discharge filed → draft discharge. All other check inputs stay fixed.

**Revised reading** · The account can be requested. The duty to explain leaves blame and liability open.

Trace `written-account-initial` (incomplete) → `written-account-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
