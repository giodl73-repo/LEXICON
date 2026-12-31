# What can the service claim improved?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `test-a-service-improvement`

**For whom** · A team preparing a public account of a service change from its internal dashboard.

Trace the headline to a specific measure, then ask what else could move the recorded number. Check for collection changes, hidden values and effects elsewhere in the service. Limit each sentence to what survives those checks.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Evidence | Evidence present in the dashboard | includes | Evidence needed for this sentence | — |
| Interference | Known alternative explanations or gaps | shares nothing with | Gaps that would defeat this reading | — |

**Where to stop** · An observed improvement in a measure does not establish the cause. A publication review must also respect the applicable disclosure rules.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Faster desk

**Does the dashboard support shorter visits without extra work at checkout?**

Total visit time falls for the tracked cohort. The report includes registration and arrival-to-departure times. Checkout staff have supplied no workload series. The visit definitions are unchanged.

| Competing reading | Initially | After the change |
|---|---|---|
| The dashboard supports both shorter visits and no recorded workload increase. | rejected | selected |
| Checkout work remains unexamined. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Evidence | registration, total visit | checkout workload | fail → pass |
| Interference | none found | changed cohort, changed clock | pass (unchanged) |

**Why these senses matter**

- Evidence · [balancing measure](../../tables/entries/balancing-measure.md) — The second half of the claim needs a measure of the possible shift in work.
- Interference · [measurement family](../../tables/entries/balancing-measure.md) — The series share the same definition and eligibility.
- Context · [outcome](../../tables/entries/control-monitoring-response.md) — The end-to-end outcome addresses a different question from the registration step.

**Initial reading** · The shorter recorded visits are supported. The claim about checkout workload needs its own series.

**Change one input** · A matched series of checkout minutes per visit shows no increase over the reporting interval.

**Evidence present in the dashboard** · registration, total visit → registration, total visit, checkout workload. All other check inputs stay fixed.

**Revised reading** · The evidence supports both recorded changes for this cohort. It cannot exclude every other burden or establish causation.

Trace `faster-desk-initial` (incomplete) → `faster-desk-revised` (complete).

## New report button

**Can the two months be compared as reports under a stable submission process?**

The register shows fewer distinct reported events per thousand encounters in May. Both months initially list the same form and eligible reporters. Duplicates were consolidated under one rule.

| Competing reading | Initially | After the change |
|---|---|---|
| The rates describe a decline under comparable reporting conditions. | selected | rejected |
| A reporting change may affect the recorded decline. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Evidence | encounter totals, distinct reports | encounter totals | pass (unchanged) |
| Interference | none found | reporter change, submission change | pass → fail |

**Why these senses matter**

- Evidence · [reporting denominator](../../tables/entries/incident-reporting-rate.md) — The report rate is scaled to comparable activity.
- Interference · [report submission](../../tables/entries/incident-reporting-rate.md) — A stable submission process is explicit in the proposed sentence.
- Context · [operational indicator](../../tables/entries/proxy-construct-validity.md) — Recorded reports are an indicator shaped by how events reach the file.

**Initial reading** · The recorded rate declined under the stated conditions. The underlying event rate is a separate claim.

**Change one input** · The audit finds that one staff group lost submission access at the start of May.

**Known alternative explanations or gaps** · none found → reporter change. All other check inputs stay fixed.

**Revised reading** · The descriptive rate still fell. The assertion of a stable reporting process no longer holds.

Trace `new-report-button-initial` (complete) → `new-report-button-revised` (incomplete).

## Blank quarter

**Can the committee describe a fall to zero in a district's public report?**

The prior quarter displays an event count. The latest district row shows a dash and its legend is absent. The reporting office has not confirmed what the symbol means.

| Competing reading | Initially | After the change |
|---|---|---|
| The published row establishes zero events in the latest quarter. | rejected | rejected |
| The dash could indicate a withheld count. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Evidence | dash | explicit zero | fail (unchanged) |
| Interference | **unknown** | withheld value, missing submission | unresolved → fail |

**Why these senses matter**

- Evidence · [display legend](../../tables/entries/health-table-suppression.md) — A zero claim requires explicit evidence of zero in the release.
- Interference · [primary cell suppression](../../tables/entries/health-table-suppression.md) — The committee needs the publication status before interpreting the symbol.
- Context · [missing value convention](../../tables/entries/dataset-documentation.md) — A missing or masked value requires a documented convention.

**Initial reading** · A dash alone cannot support the zero claim. Its specific meaning is unresolved.

**Change one input** · The publisher supplies the approved legend identifying this mark as a withheld value.

**Known alternative explanations or gaps** · **unknown** → withheld value. All other check inputs stay fixed.

**Revised reading** · Report the count as withheld. A district change to zero cannot be established from this release.

Trace `blank-quarter-initial` (incomplete) → `blank-quarter-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
