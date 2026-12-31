# Which time belongs in the working-hours total?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `audit-the-hours`

**For whom** · A researcher reconciling a weekly diary with a pay report.

Name the person, week and jobs covered. Match the time category on the source to the measure. Check for exclusions such as leave, repeated intervals or a change of reference week before adding the hours.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Basis | Basis of source entry | matches | Basis of the requested total | — |
| Exceptions | Conditions on the entry | shares nothing with | Reasons to exclude it | — |

**Where to stop** · Each measure uses the boundary stated in the example. Payroll treatment and statistical working time can differ. Neither determines what a person is legally owed.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Setup hour

**Can the analyst count the early hour as work this week?**

The local diary counts preparation for the assigned task, excludes travel from home and accepts each interval once. A worker logs an hour of setup at the site before opening.

| Competing reading | Initially | After the change |
|---|---|---|
| Include the hour in actual work. | selected | rejected |
| The separate entry may count an hour already included. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | assigned preparation | assigned preparation | pass (unchanged) |
| Exceptions | on site | home commute, duplicate interval | pass → fail |

**Why these senses matter**

- Basis · [related working time](../../tables/entries/hours-actually-worked.md) — Setup is included by the activity rule.
- Exceptions · [nonwork interval](../../tables/entries/hours-actually-worked.md) — The recorded hour appears to describe work at the site.
- Context · [duration](../../tables/entries/temporal-organization.md) — Only one hour is at stake in this entry.

**Initial reading** · Include the documented setup hour.

**Change one input** · The recorder finds the same hour in the opening shift total under another label.

**Conditions on the entry** · on site → duplicate interval. All other check inputs stay fixed.

**Revised reading** · Retain the work once and exclude this additional entry. The task remains eligible.

Trace `setup-hour-initial` (complete) → `setup-hour-revised` (incomplete).

## Festival week

**May the interviewer record forty as usual main-job hours?**

The respondent worked forty hours on the main job during a festival. The survey accepts only the ordinary pattern and excludes one-off overtime. The extra ten hours were festival cover.

| Competing reading | Initially | After the change |
|---|---|---|
| Forty is the usual weekly figure. | rejected | selected |
| Forty describes an exceptional week. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | main job | main job | pass (unchanged) |
| Exceptions | one time overtime | one time overtime, temporary reduction | fail → pass |

**Why these senses matter**

- Basis · [usual job scope](../../tables/entries/usual-hours.md) — Both the question and response concern one job.
- Exceptions · [temporary departure](../../tables/entries/usual-hours.md) — The special shift changes actual time for this week.
- Context · [employment relationship](../../tables/entries/labor-status-quality.md) — The respondent separates the main job from other work relationships.

**Initial reading** · Keep forty as the week's report and seek the ordinary figure.

**Change one input** · The corrected diary shows that festival staffing began a permanent ten-hour weekly increase, confirmed as the new normal.

**Conditions on the entry** · one time overtime → regular weekly pattern. All other check inputs stay fixed.

**Revised reading** · Forty now fits the respondent's ordinary schedule under this rule. Keep the date of the change.

Trace `festival-week-initial` (incomplete) → `festival-week-revised` (complete).

## Four hours

**Do these four credited hours count as paid leave used in May?**

The measure counts compensated absences in May and excludes unused accrual. A four-hour payroll entry carries a paid leave code. The detail field lists it as a balance credit only.

| Competing reading | Initially | After the change |
|---|---|---|
| The entry records four hours used. | rejected | selected |
| The worker earned leave for later use. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | paid leave | paid leave | pass (unchanged) |
| Exceptions | unused accrual | unused accrual, outside May | fail → pass |

**Why these senses matter**

- Basis · [leave pay](../../tables/entries/paid-leave.md) — The payroll category identifies the benefit.
- Exceptions · [leave taken](../../tables/entries/paid-leave.md) — A balance increase alone supplies no dated use.
- Context · [deontic permission](../../tables/entries/deontic-obligation-permission-prohibition-optionality-waiver-exemption.md) — Access to a benefit differs from exercising permission to be away.

**Initial reading** · Keep the four hours out of the use total.

**Change one input** · A corrected detail code and signed diary identify four hours away with pay during May.

**Conditions on the entry** · unused accrual → absence in May. All other check inputs stay fixed.

**Revised reading** · Count four hours of paid leave used. Keep them outside actual work under the diary rule.

Trace `four-hours-initial` (incomplete) → `four-hours-revised` (complete).

## Evening stall

**Does the second shift count as a second job?**

The study counts distinct employers during a common week. The market roster shows an evening stall shift and a morning shop shift for the same person. The employer file is unavailable.

| Competing reading | Initially | After the change |
|---|---|---|
| The person has two jobs in the study. | unresolved | selected |
| Both shifts could belong to one employer. | retained-option | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | same reference week | same reference week | pass (unchanged) |
| Exceptions | **unknown** | same employer | unresolved → pass |

**Why these senses matter**

- Basis · [simultaneous holding](../../tables/entries/multiple-jobholding.md) — Both shifts occur during the observation period.
- Exceptions · [job distinction](../../tables/entries/multiple-jobholding.md) — The employer boundary determines whether a second job exists here.
- Context · [set cardinality](../../tables/entries/cardinality-ordinality-rank-index-relationship-cardinality-ordinal-scale-value.md) — Two rows are insufficient evidence for two distinct jobs.

**Initial reading** · Leave the job count open pending the employer file.

**Change one input** · The contracts identify separate employers for the shop and stall.

**Conditions on the entry** · **unknown** → different employers. All other check inputs stay fixed.

**Revised reading** · Count one multiple jobholder and two jobs under this rule. A main job designation needs further data.

Trace `evening-stall-initial` (incomplete) → `evening-stall-revised` (complete).

## Clock repair

**Can the timekeeper retain the corrected duration in the total?**

The return needs elapsed working hours for a single shift. A clerk repaired a reversed start and finish. The replacement gives six hours and the original was marked removed.

| Competing reading | Initially | After the change |
|---|---|---|
| Include the corrected six hours once. | selected | rejected |
| An unresolved duplicate could inflate the total. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Basis | elapsed work hours | elapsed work hours | pass (unchanged) |
| Exceptions | original removed | original still counted, repair unverified | pass → fail |

**Why these senses matter**

- Basis · [quantity](../../tables/entries/number-numeral-quantity-magnitude-measurement.md) — The corrected figure is an amount of time for this shift.
- Exceptions · [error recovery](../../tables/entries/human-action-error-and-recovery.md) — Recovery must replace the erroneous contribution in the total.
- Context · [actual hours total](../../tables/entries/hours-actually-worked.md) — Summing eligible intervals requires one contribution per interval.

**Initial reading** · Use the replacement in the reconciled total.

**Change one input** · An export retains both the original row and its replacement.

**Conditions on the entry** · original removed → original still counted. All other check inputs stay fixed.

**Revised reading** · Hold the unreconciled total. The six-hour correction itself can stand while the duplicate is removed.

Trace `clock-repair-initial` (complete) → `clock-repair-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
