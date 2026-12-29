# Can these offers be compared on the stated terms?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `audit-a-tender`

**For whom** · A purchasing reviewer deciding whether to return a comparison for correction.

List the documents that place the offers on common terms. Compare recorded departures with the exclusions in the brief. Recompute a ranking only after fixing any difference in scope or method.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| File | Materials in the record | covers every item in | Minimum comparison file | — |
| Departure | Departures found in the audit | shares nothing with | Departures that bar comparison | — |

**Where to stop** · The comparison can clear a documentary check while the merits, authority to contract and actual cost remain unsettled.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## East hall

**Did every shortlisted carpenter receive the same chance to price the hall?**

The hall invites four qualified shops. The local brief requires the same drawing for each shop. The list and dispatch log survive, but a correction went to only three.

| Competing reading | Initially | After the change |
|---|---|---|
| The four prices can be compared on equal terms. | rejected | selected |
| A missing drawing update changes the scope for one shop. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| File | shortlist, dispatch log | shortlist, dispatch log | pass (unchanged) |
| Departure | different drawings | different drawings, late notice | fail → pass |

**Why these senses matter**

- File · [invitation pool](../../tables/entries/procurement-competition.md) — The invitation list and log identify the four recipients.
- Departure · [bid notice](../../tables/entries/procurement-competition.md) — The updated drawing changes the number of cabinets.
- Context · [practical usability](../../tables/entries/effective-access.md) — Possessing the latest specification determines whether a shop can prepare a comparable bid.

**Initial reading** · Although four shops received invitations, the fourth priced a different drawing.

**Change one input** · A signed delivery receipt shows the fourth shop received the identical correction by courier before pricing.

**Departures found in the audit** · different drawings → none found. All other check inputs stay fixed.

**Revised reading** · The recorded drawing discrepancy is resolved. The panel may proceed to its other checks.

Trace `east-hall-initial` (incomplete) → `east-hall-revised` (complete).

## Bus shelters

**Does the ranking of the shelter bids follow the published scoring method?**

The board filed its rubric, individual scores and total sheet. A note says durability was given twice the announced weight. The rules exclude a ranking with changed weights.

| Competing reading | Initially | After the change |
|---|---|---|
| The ranking follows the stated method. | rejected | rejected |
| Durability has acquired extra influence. | selected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| File | rubric, scores, totals | rubric, scores, totals | pass → fail |
| Departure | changed weight | changed weight, changed scale | fail (unchanged) |

**Why these senses matter**

- File · [tender scoring scale](../../tables/entries/tender-award-criteria.md) — The component scores are needed to retrace the total.
- Departure · [award weight](../../tables/entries/tender-award-criteria.md) — A multiplier can change rank even if component marks stay fixed.
- Context · [score](../../tables/entries/evaluation-measure-scale-criterion.md) — The score condenses several observations about each offer.

**Initial reading** · Withhold the ranking while the weight discrepancy stands.

**Change one input** · The apparent individual score sheet proves to be a blank template.

**Materials in the record** · rubric, scores, totals → rubric, totals. All other check inputs stay fixed.

**Revised reading** · The weight discrepancy remains and the ranking can no longer be reconstructed from the file.

Trace `bus-shelters-initial` (incomplete) → `bus-shelters-revised` (incomplete).

## Reading lamps

**May the library compare the two lamp cost totals as filed?**

Both totals cover the specified light output and include purchases, energy and disposal. The summary identifies a common six-year period and the same price basis.

| Competing reading | Initially | After the change |
|---|---|---|
| The cost totals meet the library's comparison rule. | selected | rejected |
| One ledger covers fewer years. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| File | purchase, energy, disposal | purchase, energy, disposal | pass (unchanged) |
| Departure | none found | different periods, different price bases | pass → fail |

**Why these senses matter**

- File · [cost stream](../../tables/entries/whole-life-cost.md) — The library requires all three types of payment for these lamps.
- Departure · [cost study period](../../tables/entries/whole-life-cost.md) — Equal service periods prevent an apparent saving from ending the calculation early.
- Context · [life cycle comparison](../../tables/entries/asset-life-cycle-plan.md) — The alternatives must deliver the same planned lighting service.

**Initial reading** · The summary supplies common terms and the listed cost categories.

**Change one input** · The second workbook stops after year four, despite its six-year summary heading.

**Departures found in the audit** · none found → different periods. All other check inputs stay fixed.

**Revised reading** · Return the second estimate for the missing years. Its cheaper total cannot yet rank the lamps.

Trace `reading-lamps-initial` (complete) → `reading-lamps-revised` (incomplete).

## Studio review

**Can the design school accept a review as verification of its accessibility specification?**

The school requires the specification and the completed inspection report. A file holds the specification and an appointment letter. Both refer to the right studio and edition.

| Competing reading | Initially | After the change |
|---|---|---|
| The file documents verification. | rejected | selected |
| An appointment alone leaves the inspection unproved. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| File | specification, appointment | specification, inspection report | fail → pass |
| Departure | none found | wrong studio, wrong edition | pass (unchanged) |

**Why these senses matter**

- File · [audit](../../tables/entries/assurance-assessment-audit-certification.md) — An audit needs evidence of the inspection actually performed.
- Departure · [verification](../../tables/entries/requirement-specification-verification-validation.md) — Verification compares the particular studio with the specified requirements.
- Context · [tender scoring scale](../../tables/entries/tender-award-criteria.md) — A declared assessment method makes the missing scored record distinguishable from a plan to assess.

**Initial reading** · Keep the review pending. Matching identifiers cannot substitute for a completed inspection.

**Change one input** · The examiner supplies the signed report with a result for every requirement.

**Materials in the record** · specification, appointment → specification, appointment, inspection report. All other check inputs stay fixed.

**Revised reading** · The record now documents verification. Users' experience of the studio remains a separate question.

Trace `studio-review-initial` (incomplete) → `studio-review-revised` (complete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
