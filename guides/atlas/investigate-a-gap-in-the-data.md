# Where did the missing records go?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `investigate-a-gap-in-the-data`

**For whom** · A reviewer investigating a break in a service series assembled from several files.

Reconstruct the route from the original observation to the reported value. Locate omitted units, failed links and revised definitions. Look for evidence that can distinguish a true absence from an administrative gap.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Trail | Available records for tracing the gap | covers every item in | Records needed to investigate this gap | — |
| Objection | Remaining problems in the comparison | shares nothing with | Problems excluded by the intended reading | — |

**Where to stop** · An intact record trail supports a comparison under the documented rules. It cannot identify the experiences of people who never entered the data.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Split register

**Can the review estimate both false and missed links in its test set?**

Two administrative files are joined. Reviewers verify every accepted pair but lack the full truth set for the selected test records. The audit assumes no unresolved identities in any supplied reference record.

| Competing reading | Initially | After the change |
|---|---|---|
| Both error counts can be established for this test set. | rejected | selected |
| The verification covers only one side of the linkage decision. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Trail | accepted review | accepted review, true pair register | fail → pass |
| Objection | none found | ambiguous identities | pass (unchanged) |

**Why these senses matter**

- Trail · [missed link](../../tables/entries/record-linkage-quality.md) — Missed links require knowledge of the true pairs left outside the accepted set.
- Objection · [false link](../../tables/entries/record-linkage-quality.md) — The reviewed identities can be classified without uncertainty in this exercise.
- Context · [entity identity](../../tables/entries/identity-naming-classification-versioning.md) — Identity across files is the relation under test.

**Initial reading** · False links can be counted among the accepted pairs. The missed-link count remains open.

**Change one input** · The office supplies an independently checked complete register of true pairs for the same test records.

**Available records for tracing the gap** · accepted review → accepted review, true pair register. All other check inputs stay fixed.

**Revised reading** · Compare the two lists to count both error types within the test set. Wider performance is still untested.

Trace `split-register-initial` (incomplete) → `split-register-revised` (complete).

## Two manuals

**Can the analysts isolate a coding effect on this set of summaries?**

Both coding manuals and both tables are present. The earlier table uses last year's summaries. The later one uses this year's summaries. The question concerns the effect of applying different manuals to identical records.

| Competing reading | Initially | After the change |
|---|---|---|
| The table comparison isolates a coding effect. | rejected | selected |
| A change in the underlying cases could also explain the difference. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Trail | manuals, tables | manuals, tables | pass (unchanged) |
| Objection | different records | different records, mixed editions | fail → pass |

**Why these senses matter**

- Trail · [classification revision](../../tables/entries/health-classification-bridge.md) — Interpreting a coding change requires both definitions and the resulting counts.
- Objection · [dual coded record](../../tables/entries/health-classification-bridge.md) — Distinct records can introduce change unrelated to the coding rules.
- Context · [version](../../tables/entries/identity-naming-classification-versioning.md) — The two versions are identifiable and can be applied separately.

**Initial reading** · The manuals are known, but the tables combine a year change with a rule change.

**Change one input** · Both teams produce a replacement pair of tables by applying their manuals to the same archived summaries.

**Remaining problems in the comparison** · different records → none found. All other check inputs stay fixed.

**Revised reading** · The comparison now isolates the classification difference on these summaries. Extrapolation needs a separate argument.

Trace `two-manuals-initial` (incomplete) → `two-manuals-revised` (complete).

## March zero

**Does the district have confirmed zero events from all reporting offices for March?**

The expected office roster matches the returned forms. Every form initially appears to show an explicit zero in the event field. No missing fields are flagged.

| Competing reading | Initially | After the change |
|---|---|---|
| The report supports zero recorded events across all expected offices. | selected | rejected |
| A displayed zero may cover a missing entry. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Trail | roster, returns | roster, returns | pass (unchanged) |
| Objection | none found | blank field, missing return | pass → fail |

**Why these senses matter**

- Trail · [submission completeness](../../tables/entries/facility-reporting-completeness.md) — All expected units must be represented.
- Objection · [confirmed event zero](../../tables/entries/facility-reporting-completeness.md) — A confirmed zero requires an actual response for the indicator.
- Context · [missing value convention](../../tables/entries/dataset-documentation.md) — The import convention determines how an empty response appears.

**Initial reading** · All offices have submitted apparent zeroes. The conclusion concerns recorded events only.

**Change one input** · Inspection of one original form reveals an empty box that the dashboard displayed as zero.

**Remaining problems in the comparison** · none found → blank field. All other check inputs stay fixed.

**Revised reading** · The district has full form submission but lacks one indicator response. Withhold the all-office zero.

Trace `march-zero-initial` (complete) → `march-zero-revised` (incomplete).

## Late shift survey

**Can the survey assess differential response by shift?**

The response file contains shift labels and several unknown shifts. The invitation roster lacks shift counts. The review requires invitations and responses by shift with every shift resolved.

| Competing reading | Initially | After the change |
|---|---|---|
| The survey supports a complete comparison of response rates by shift. | rejected | rejected |
| Both denominators and some shift assignments are missing. | selected | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Trail | responses | responses, invitations | fail → pass |
| Objection | unknown shifts | unknown shifts | fail (unchanged) |

**Why these senses matter**

- Trail · [unit nonresponse](../../tables/entries/survey-nonresponse.md) — Unit response rates require the eligible invited group.
- Objection · [response propensity](../../tables/entries/survey-nonresponse.md) — Unassigned responses can change the group comparison.
- Context · [stratifying variable](../../tables/entries/stratification-aggregation.md) — Shift is the variable defining the intended strata.

**Initial reading** · The survey lacks group denominators and has unassigned responses.

**Change one input** · The office recovers invitation counts by shift without resolving the response labels.

**Available records for tracing the gap** · responses → responses, invitations. All other check inputs stay fixed.

**Revised reading** · The denominators are available. Compare bounded alternatives or resolve the remaining shift labels before reporting exact rates.

Trace `late-shift-survey-initial` (incomplete) → `late-shift-survey-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
