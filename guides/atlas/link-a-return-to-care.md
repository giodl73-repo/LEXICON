# Does the later contact belong to this episode?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `link-a-return-to-care`

**For whom** · An analyst tracing records after a discharge or first visit.

Locate the anchor event, count elapsed days under the named convention and verify the later event against the inclusion rule. Keep transfers, appointments and attended contacts distinguishable even if they fall on the same date.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Window | Elapsed days after the anchor | is at most | Last day included by the example rule | days |
| Event | Verified features of the later record | includes | Feature that qualifies the event | — |

**Where to stop** · The example windows are local reporting rules. These checks classify retrospective records and make no recommendation about a person's care.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Neighbor hospital

**Should the second stay be joined under the district's next-day transfer rule?**

The same person appears at a second hospital one day after leaving the first. The district groups stays up to one day apart only with a documented transfer. The second record lists an admission without a transfer link.

| Competing reading | Initially | After the change |
|---|---|---|
| The two stays meet the local grouping rule. | rejected | selected |
| The proximity of the dates alone is insufficient. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Window | 1 | 1 | pass (unchanged) |
| Event | admission | linked transfer | fail → pass |

**Why these senses matter**

- Window · [episode boundary](../../tables/entries/hospital-care-episode.md) — The next day is included by the stated boundary.
- Event · [linked transfer](../../tables/entries/hospital-care-episode.md) — The rule requires a transfer relationship between the two records.
- Context · [handoff communication](../../tables/entries/care-handoff.md) — A handoff document can establish the connection that dates leave open.

**Initial reading** · The timing fits, but the grouping requires evidence of transfer.

**Change one input** · The district retrieves the matched sending and receiving transfer record.

**Verified features of the later record** · admission → admission, linked transfer. All other check inputs stay fixed.

**Revised reading** · Join the two stays for this episode count and retain both facility histories.

Trace `neighbor-hospital-initial` (incomplete) → `neighbor-hospital-revised` (complete).

## Call back

**Does the encounter meet the unit's seven-day reporting rule?**

The discharge is eligible. A qualifying encounter was entered with an elapsed value of eight days. The unit counts through day seven and requires completed attendance.

| Competing reading | Initially | After the change |
|---|---|---|
| The encounter qualifies within the reporting window. | rejected | selected |
| The encounter is complete but late for the measure. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Window | 8 | 7 | fail → pass |
| Event | attendance, summary | attendance | pass (unchanged) |

**Why these senses matter**

- Window · [follow up interval](../../tables/entries/discharge-follow-up.md) — Elapsed days are counted from the eligible discharge.
- Event · [qualifying follow up](../../tables/entries/discharge-follow-up.md) — The record includes a completed event under the rule.
- Context · [care pathway](../../tables/entries/care-health-service-provider-recipient-pathway-continuity.md) — The discharge and encounter belong to the same care pathway.

**Initial reading** · The encounter meets the event rule and falls one day beyond the reporting window.

**Change one input** · The clerk finds that eight was the filing delay. The encounter took place on day seven.

**Elapsed days after the anchor** · 8 → 7. All other check inputs stay fixed.

**Revised reading** · Include the completed encounter at the inclusive edge of the window.

Trace `call-back-initial` (incomplete) → `call-back-revised` (complete).

## Planned return

**Does the return belong in the unplanned thirty-day count?**

An eligible discharge is followed by an inpatient admission 18 days later. The first extract classifies the admission as unplanned. The report includes only unplanned inpatient returns.

| Competing reading | Initially | After the change |
|---|---|---|
| The return qualifies under the report definition. | selected | rejected |
| A planned admission would be excluded. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Window | 18 | 30 | pass (unchanged) |
| Event | inpatient, unplanned | unplanned | pass → fail |

**Why these senses matter**

- Window · [readmission window](../../tables/entries/hospital-readmission.md) — The report follows the index discharge for thirty days.
- Event · [planned return exclusion](../../tables/entries/hospital-readmission.md) — The planned status decides eligibility for this verified inpatient return.
- Context · [clinical outcome](../../tables/entries/clinical-outcome-response-recovery-remission-quality-of-life.md) — The recorded event is the outcome being counted, independent of its cause.

**Initial reading** · Count the return under the first classification. The result alone says nothing about preventability.

**Change one input** · A linked schedule and review under the report's definition classify the return as planned.

**Verified features of the later record** · inpatient, unplanned → inpatient, planned. All other check inputs stay fixed.

**Revised reading** · Exclude this admission from the unplanned count while retaining it in the utilization record.

Trace `planned-return-initial` (complete) → `planned-return-revised` (incomplete).

## Roster window

**Can this visit add to the designated practitioner's numerator?**

The local roster follows a person for 90 elapsed days from registration. A visit on day 95 lists the usual team but lacks an individual practitioner identifier. The measure credits the named practitioner only.

| Competing reading | Initially | After the change |
|---|---|---|
| The visit adds to the usual-practitioner numerator. | rejected | rejected |
| The date and identity both fall short of the rule. | selected | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Window | 95 | 90 | fail → pass |
| Event | usual team | named practitioner | fail (unchanged) |

**Why these senses matter**

- Window · [visit denominator](../../tables/entries/provider-continuity-index.md) — The visit must belong to the counted period.
- Event · [provider granularity](../../tables/entries/provider-continuity-index.md) — Team membership alone cannot establish practitioner identity.
- Context · [fraction](../../tables/entries/comparative-quantity.md) — The numerator is restricted to qualifying visits within the denominator.

**Initial reading** · The visit lies outside the period and the attending practitioner is unknown.

**Change one input** · The encounter timestamp is corrected from the billing date to day 89.

**Elapsed days after the anchor** · 95 → 89. All other check inputs stay fixed.

**Revised reading** · The visit now enters the eligible denominator. Its practitioner remains unresolved, so withhold numerator credit pending identification.

Trace `roster-window-initial` (incomplete) → `roster-window-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
