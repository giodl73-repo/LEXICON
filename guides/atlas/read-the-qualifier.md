# What does the number on this line actually assert?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `read-the-qualifier`

**For whom** · Anyone comparing results that carry flags, bounds or review labels.

Read the qualifier with the value. Name the status the proposed use accepts. Then ask whether any flag on this particular record rules that use out. Preserve the original report when translating it for a new table.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Status | Uses permitted by the record | includes | Proposed use | — |
| Flags | Flags on the observation | shares nothing with | Flags barring that use | — |

**Where to stop** · An acceptable record for one use may be too coarse for another. The checks classify what a report says. Estimating an unreported value needs a separate model.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Lake bound

**Can the editor print 4 as the measured amount in the lake survey?**

The export has a numeric field of 4 and a less-than flag. The archive allows either an inequality or a numeric summary for quantified results. A note permits the bound to be printed.

| Competing reading | Initially | After the change |
|---|---|---|
| Four is a measured point. | rejected | selected |
| Four is the reporting boundary. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Status | bound display, point display | point display | pass (unchanged) |
| Flags | less than | less than, greater than | fail → pass |

**Why these senses matter**

- Status · [left censoring](../../tables/entries/censored-observation.md) — The export format permits both displays across the collection.
- Flags · [censor indicator](../../tables/entries/censored-observation.md) — The flag constrains which display applies to this row.
- Context · [variable documentation](../../tables/entries/dataset-documentation.md) — The codebook identifies the numeric field as the limit when this flag appears.

**Initial reading** · Preserve the inequality. Printing 4 by itself turns an upper bound into a point.

**Change one input** · A signed correction removes the flag and confirms a quantified result of 4 in this row.

**Flags on the observation** · less than → none found. All other check inputs stay fixed.

**Revised reading** · The corrected report supports the point display. Keep the superseded row with its revision history.

Trace `lake-bound-initial` (incomplete) → `lake-bound-revised` (complete).

## Unopened bottle

**Can the transport blank clear the sampling pump in this audit?**

A sealed bottle accompanied a pump kit on its journey and returned without a reported signal. The route sheet permits review of shipping only. The audit calls for a pump contact check.

| Competing reading | Initially | After the change |
|---|---|---|
| The bottle documents a clean pump pathway. | rejected | selected |
| The bottle covers transit while pump contact is untested. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Status | shipping | pump contact | fail → pass |
| Flags | none found | wrong shipment, broken custody | pass (unchanged) |

**Why these senses matter**

- Status · [blank exposure path](../../tables/entries/field-blank.md) — Only stages actually encountered can be assessed from this blank.
- Flags · [blank association](../../tables/entries/field-blank.md) — The shipment identity and custody are documented.
- Context · [comparison condition](../../tables/entries/experimental-comparison.md) — The comparison must include the operation that the reviewer wants to assess.

**Initial reading** · The bottle supports the transit check. Its route bypassed the pump.

**Change one input** · The reviewer finds the associated equipment blank from the same shipment. Its record confirms contact with the pump and no reported signal.

**Uses permitted by the record** · shipping → shipping, pump contact. All other check inputs stay fixed.

**Revised reading** · The expanded file now covers pump contact under this reporting rule. It cannot establish that every sample was free of all contamination.

Trace `unopened-bottle-initial` (incomplete) → `unopened-bottle-revised` (complete).

## July flow

**May the planning office close its annual table with the July discharge figure?**

The office accepts signed monthly records for annual totals. Its archive contains a reviewed July row with no open flag. The live page also shows a newer daily estimate.

| Competing reading | Initially | After the change |
|---|---|---|
| The archived monthly record qualifies for the annual table. | selected | rejected |
| An open review may still bar the archived record. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Status | annual table, working note | annual table | pass (unchanged) |
| Flags | none found | review reopened, withdrawn | pass → fail |

**Why these senses matter**

- Status · [approval interval](../../tables/entries/provisional-data.md) — The office permits signed monthly figures for this use.
- Flags · [quality flag scope](../../tables/entries/provisional-data.md) — Check flags on July itself, since a newer daily item has separate status.
- Context · [document edition](../../tables/entries/document-revision-lineage.md) — The office must be able to identify the exact object retrieved.

**Initial reading** · The monthly row qualifies under the office rule. A newer daily estimate alone leaves that status intact.

**Change one input** · The publisher flags July for renewed review after discovering a shift in the station rating.

**Flags on the observation** · none found → review reopened. All other check inputs stay fixed.

**Revised reading** · Reopen the annual calculation. Preserve the old snapshot for explaining any subsequent revision.

Trace `july-flow-initial` (complete) → `july-flow-revised` (incomplete).

## Permit skip

**Does this blank belong in the survey's unanswered-item total?**

The row falls within the permit module. The export lost the reason for the blank. The quality report excludes structural skips and suppressed responses.

| Competing reading | Initially | After the change |
|---|---|---|
| The question was offered and unanswered. | unresolved | rejected |
| A routing rule could have bypassed the question. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Status | item review, module review | item review | pass (unchanged) |
| Flags | **unknown** | structural skip, suppressed | unresolved → fail |

**Why these senses matter**

- Status · [applicability filter](../../tables/entries/missing-data-codes.md) — The row is within the module under audit.
- Flags · [structural omission](../../tables/entries/missing-data-codes.md) — The missing source code determines whether the blank counts.
- Context · [missing value convention](../../tables/entries/dataset-documentation.md) — The export used a single empty field for three source states.

**Initial reading** · The module is relevant, but defer classification until the original code is available.

**Change one input** · The source file shows a skip because the rider did not own a car.

**Flags on the observation** · **unknown** → structural skip. All other check inputs stay fixed.

**Revised reading** · Exclude this row from unanswered permit questions. Keep it in the overall survey return count.

Trace `permit-skip-initial` (incomplete) → `permit-skip-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
