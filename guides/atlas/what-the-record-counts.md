# Can the recorded event stand for the published outcome?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `what-the-record-counts`

**For whom** · A data editor reconstructing a count from an administrative file.

Write the real-world unit and event named in the claim. Compare them with what generated a row. Examine the evidence that connects, distinguishes or validates the records before using the row count as an outcome count.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Unit | Unit or event represented | matches | Unit or event being counted | — |
| Check | Evidence from the record | includes | Required check on this interpretation | — |

**Where to stop** · A consistent file can still omit relevant people, repeat events or describe a different process. These comparisons cannot establish individual circumstances outside the record.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Two mondays

**Should the editor collapse the two Monday rows in the visit count?**

The report counts visits. Two rows have the same visitor and day. The local rule requires confirmation that the transactions describe one visit. The clerk confirms only the shared visitor.

| Competing reading | Initially | After the change |
|---|---|---|
| The rows should be combined as one visit. | rejected | selected |
| The visitor may have left and returned. | retained-option | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Unit | visit | visit | pass (unchanged) |
| Check | same visitor | same visit confirmed | fail → pass |

**Why these senses matter**

- Unit · [duplicate target](../../tables/entries/record-deduplication.md) — The output is an event count.
- Check · [duplicate decision](../../tables/entries/record-deduplication.md) — A person match leaves the number of visits open.
- Context · [link target](../../tables/entries/record-linkage-quality.md) — The linkage target must be the occurrence under review.

**Initial reading** · Flag the pair for review without collapsing it on this evidence.

**Change one input** · The clerk finds a documented repeat submission of the first transaction.

**Evidence from the record** · same visitor → same visitor, same visit confirmed. All other check inputs stay fixed.

**Revised reading** · Combine these rows for the visit count and retain their source identifiers.

Trace `two-mondays-initial` (incomplete) → `two-mondays-revised` (complete).

## Delivered books

**Can the library count the rows as completed deliveries?**

The dashboard claims deliveries. The administrative file creates a row on approval. It also carries a separate receipt confirmation, verified for every displayed row.

| Competing reading | Initially | After the change |
|---|---|---|
| The count is explicitly based on delivery events. | rejected | selected |
| The table is organized around approvals. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Unit | approval | delivery | fail → pass |
| Check | receipt verified | receipt verified | pass (unchanged) |

**Why these senses matter**

- Unit · [record creation trigger](../../tables/entries/administrative-data-purpose.md) — The event creating the selected row differs from the event named in the report.
- Check · [statistical reuse fit](../../tables/entries/administrative-data-purpose.md) — The separate receipt field could support an outcome-specific selection.
- Context · [operational indicator](../../tables/entries/proxy-construct-validity.md) — Approval is an operational indicator that can diverge from receipt.

**Initial reading** · The totals may coincide here. Define the measure using confirmed delivery events to avoid a misleading series.

**Change one input** · The query now counts one confirmed delivery event per receipt, independently of how applications were grouped.

**Unit or event represented** · approval → delivery. All other check inputs stay fixed.

**Revised reading** · The event and confirmation fit the delivery measure. Check coverage outside this service separately.

Trace `delivered-books-initial` (incomplete) → `delivered-books-revised` (complete).

## Return before loan

**Does the report document a passed date-order check for this loan?**

The file concerns the correct loan. A completed format check is visible. The cross-field rule compares return and issue dates but the results page is missing.

| Competing reading | Initially | After the change |
|---|---|---|
| The record has passed the order rule. | unresolved | rejected |
| The visible result may cover formatting alone. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Unit | selected loan | selected loan | pass (unchanged) |
| Check | **unknown** | date order passed | unresolved → fail |

**Why these senses matter**

- Unit · [validation scope](../../tables/entries/data-validation-rule.md) — The rule and record must concern the same event.
- Check · [cross field condition](../../tables/entries/data-validation-rule.md) — A format result cannot settle the relationship between dates.
- Context · [verification](../../tables/entries/requirement-specification-verification-validation.md) — The required verification is a specific field comparison.

**Initial reading** · Hold the order result open pending the report.

**Change one input** · The restored page records a return date earlier than the loan date.

**Evidence from the record** · **unknown** → format passed, date order failed. All other check inputs stay fixed.

**Revised reading** · The dates need review under the rule. The file alone cannot identify which date is wrong.

Trace `return-before-loan-initial` (incomplete) → `return-before-loan-revised` (incomplete).

## Visit or sign

**Does the teaching register count delivery of an intervention?**

The fictional terminology exercise asks for delivered interventions. The file contains only observations coded as clinical signs. The event dictionary requires a separate delivery code.

| Competing reading | Initially | After the change |
|---|---|---|
| The file supports a count of interventions delivered. | rejected | rejected |
| The rows describe observations alone. | selected | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Unit | observed sign | delivered action | fail (unchanged) |
| Check | observation code | delivery code | fail → pass |

**Why these senses matter**

- Unit · [clinical sign](../../tables/entries/clinical-sign-symptom-syndrome-diagnosis-differential-diagnosis-prognosis.md) — A sign is recorded as an observation in this codebook.
- Check · [health intervention](../../tables/entries/prevention-intervention-treatment-therapy-rehabilitation.md) — The intervention category requires evidence of a documented action.
- Context · [record creation trigger](../../tables/entries/administrative-data-purpose.md) — The encounter record can contain observations without any intervention entry.

**Initial reading** · The file does not establish an intervention count.

**Change one input** · A separate delivery code appears in an associated register. The current query still selects sign rows.

**Evidence from the record** · observation code → observation code, delivery code. All other check inputs stay fixed.

**Revised reading** · The linked evidence is now available. The counting unit still needs to change to delivered actions.

Trace `visit-or-sign-initial` (incomplete) → `visit-or-sign-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
