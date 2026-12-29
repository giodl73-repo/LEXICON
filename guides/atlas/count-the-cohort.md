# Who belongs in this education indicator?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `count-the-cohort`

**For whom** · A school data officer reconciling student records for an internal report.

Write the inclusion event, population and time window. Check the record for the required event and for exclusions under that indicator. Keep uncertain departures visible and distinguish a membership count from a measure of attendance.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Include | Events recorded | includes | Inclusion event | — |
| Exclude | Other recorded circumstances | shares nothing with | Circumstances excluding this count | — |

**Where to stop** · The fictional rules govern each report. A missed day, a transfer and an exit from schooling have different consequences.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## October roll

**Does Tessa belong in the school's October snapshot?**

The school counts a registration by October 1 unless withdrawal took effect before then. The file lists September entry and departure on October 3.

| Competing reading | Initially | After the change |
|---|---|---|
| Tessa belongs in the snapshot. | selected | rejected |
| The departure may remove her from the count. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Include | registered by October 1 | registered by October 1 | pass (unchanged) |
| Exclude | later withdrawal | earlier withdrawal | pass → fail |

**Why these senses matter**

- Include · [enrollment event](../../tables/entries/school-enrollment.md) — Entry precedes the reference day.
- Exclude · [enrollment span](../../tables/entries/school-enrollment.md) — The enrollment interval includes October 1 on these dates.
- Context · [set membership](../../tables/entries/mathematical-set-collection-membership-relation-function-structure.md) — This is membership in a dated set of learners.

**Initial reading** · Include Tessa in the October snapshot.

**Change one input** · A transfer document corrects the effective withdrawal date to September 28.

**Other recorded circumstances** · later withdrawal → earlier withdrawal. All other check inputs stay fixed.

**Revised reading** · Remove Tessa from the snapshot. She remains part of the term's distinct enrollment.

Trace `october-roll-initial` (complete) → `october-roll-revised` (incomplete).

## Snow morning

**Should Tuesday morning add one attended session to the return?**

The rule credits a check-in during a scheduled open session. The electronic register contains a check-in and the calendar flags a weather closure that morning.

| Competing reading | Initially | After the change |
|---|---|---|
| Credit the session. | rejected | selected |
| The closure removes the whole session from the measure. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Include | check in | check in | pass (unchanged) |
| Exclude | weather closure | weather closure, holiday | fail → pass |

**Why these senses matter**

- Include · [attendance credit](../../tables/entries/attendance-rate.md) — The learner has a recorded arrival.
- Exclude · [expected attendance](../../tables/entries/attendance-rate.md) — Expected time excludes a closure even when a badge entry exists.
- Context · [record](../../tables/entries/information-data-signal-noise.md) — The register documents an arrival rather than the school's operating status.

**Initial reading** · Exclude the morning from both time counts under this rule.

**Change one input** · The office corrects the closure to Wednesday and confirms Tuesday was open.

**Other recorded circumstances** · weather closure → open session. All other check inputs stay fixed.

**Revised reading** · Tuesday contributes one attended and one eligible session. Reconcile Wednesday separately.

Trace `snow-morning-initial` (incomplete) → `snow-morning-revised` (complete).

## Late diploma

**Can the school include Max in the four-year numerator?**

Max is in the adjusted cohort. The rule requires a diploma by June 30 of year four. The diploma file is complete but the award date is unreadable.

| Competing reading | Initially | After the change |
|---|---|---|
| Max contributes an on-time graduation. | unresolved | rejected |
| Max may have finished after the cutoff. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Include | diploma | diploma | pass (unchanged) |
| Exclude | **unknown** | after June 30 | unresolved → fail |

**Why these senses matter**

- Include · [qualifying credential](../../tables/entries/cohort-graduation.md) — The credential is of the kind accepted by this report.
- Exclude · [completion window](../../tables/entries/cohort-graduation.md) — The award date determines timeliness.
- Context · [set membership](../../tables/entries/mathematical-set-collection-membership-relation-function-structure.md) — Cohort membership has already been verified.

**Initial reading** · Hold the numerator decision open until the date can be read.

**Change one input** · The registrar confirms the award on July 2.

**Other recorded circumstances** · **unknown** → after June 30. All other check inputs stay fixed.

**Revised reading** · Exclude this diploma from the four-year numerator and retain Max in the adjusted cohort under this rule.

Trace `late-diploma-initial` (incomplete) → `late-diploma-revised` (incomplete).

## March move

**Does a March departure qualify as a dropout event here?**

The exercise requires a term exit and excludes a verified transfer or completion. A March exit is recorded with an acknowledged transfer.

| Competing reading | Initially | After the change |
|---|---|---|
| Count a dropout event. | rejected | rejected |
| The transfer excludes this exit. | selected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Include | term exit | term exit | pass → fail |
| Exclude | verified transfer | verified transfer, completion | fail (unchanged) |

**Why these senses matter**

- Include · [dropout event](../../tables/entries/school-dropout.md) — The recorded departure falls in the reporting period.
- Exclude · [exit destination](../../tables/entries/school-dropout.md) — Continued enrollment is a local exclusion.
- Context · [record](../../tables/entries/information-data-signal-noise.md) — The receiving school's acknowledgment supplies destination evidence.

**Initial reading** · Exclude the verified transfer from this event count.

**Change one input** · A correction places the exit in February, before the reporting term began.

**Events recorded** · term exit → exit before term. All other check inputs stay fixed.

**Revised reading** · The exit also falls outside the period. Keep the two reasons for exclusion separate.

Trace `march-move-initial` (incomplete) → `march-move-revised` (incomplete).

## Alumni chair

**Does Pat enter the family succession cohort for the alumni exhibit?**

The exhibit counts new officeholders who succeeded a relative this year and excludes acting appointments. The record shows succession to Pat's aunt and a permanent appointment.

| Competing reading | Initially | After the change |
|---|---|---|
| Pat qualifies for the family succession display. | selected | rejected |
| The claimed family connection may be informal. | rejected | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Include | assumed office this year | assumed office this year | pass (unchanged) |
| Exclude | aunt, permanent office | unrelated predecessor, acting appointment | pass → fail |

**Why these senses matter**

- Include · [succession](../../tables/entries/inheritance-transmission-succession-bequest.md) — The display follows a change of office during the year.
- Exclude · [kinship](../../tables/entries/descent-kinship-pedigree-genealogy.md) — The predecessor is a relative and the role is substantive.
- Context · [cohort entry](../../tables/entries/cohort-graduation.md) — A specific entry event defines the display cohort.

**Initial reading** · Include Pat in the exhibit under the stated terms.

**Change one input** · The archivist confirms the earlier chair was an unrelated person called Aunt as a nickname.

**Other recorded circumstances** · aunt, permanent office → unrelated predecessor, permanent office. All other check inputs stay fixed.

**Revised reading** · Keep the succession in the office history and remove it from the family display.

Trace `alumni-chair-initial` (complete) → `alumni-chair-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
