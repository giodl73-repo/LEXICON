# Did an expanded service reach the intended group?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `follow-service-reach`

**For whom** · A community reviewer checking a claim about who gained access.

Name the intended group and the specific provision that would make a difference. Combine schedules, eligibility and service records with evidence about that group. Distinguish an available opportunity from documented use.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Requirements | Provisions or evidence in the record | covers every item in | Provisions or evidence the group needs | — |
| Population | Population or unit described | matches | Population or unit named in the claim | — |

**Where to stop** · These tests establish the scope of an access claim. An available service can go unused, and a recorded contact alone does not demonstrate an improvement in health.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Last return

**Did the evening branch create a feasible trip for night-shift workers?**

Night-shift workers previously lacked a visit before work. A new branch accepts them and opens before their shift. A public route gets them there but offers no timely onward trip to work.

| Competing reading | Initially | After the change |
|---|---|---|
| The expansion creates a feasible trip for these workers. | rejected | selected |
| A missing onward connection defeats the new opportunity. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Requirements | arrival, open hours | arrival, open hours, onward trip | fail → pass |
| Population | night workers | night workers | pass (unchanged) |

**Why these senses matter**

- Requirements · [route schedule fit](../../tables/entries/community-service-reach.md) — The visit must fit between the route arrival and the start of work.
- Population · [intended community](../../tables/entries/community-service-reach.md) — The schedule concerns the group named in the expansion objective.
- Context · [temporal availability](../../tables/entries/effective-access.md) — An open desk helps only during hours the intended group can use.

**Initial reading** · Arrival and opening hours align. The onward journey prevents the claimed gain.

**Change one input** · A timetable correction confirms a connecting bus to the workplace before the shift begins.

**Provisions or evidence in the record** · arrival, open hours → arrival, open hours, onward trip. All other check inputs stay fixed.

**Revised reading** · The branch now offers the group a newly feasible journey. Attendance still needs separate evidence.

Trace `last-return-initial` (incomplete) → `last-return-revised` (complete).

## District calls

**Can the district calculate qualifying coverage among everyone in need?**

A registry includes distinct recipients and a verified completion checklist. Its population file contains enrollees only. The district definition also includes unenrolled residents who qualify.

| Competing reading | Initially | After the change |
|---|---|---|
| The registry is sufficient for district coverage. | rejected | selected |
| The file omits people in need outside enrollment. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Requirements | recipients, completion | recipients, completion | pass (unchanged) |
| Population | enrollees | residents in need | fail → pass |

**Why these senses matter**

- Requirements · [service completion](../../tables/entries/service-coverage.md) — The local measure requires both contact and completed service elements.
- Population · [population in need](../../tables/entries/service-coverage.md) — The denominator must include everyone meeting the need definition.
- Context · [eligible nonparticipation](../../tables/entries/program-take-up.md) — Eligible nonparticipants can disappear from an enrollment-only file.

**Initial reading** · The registry supports an enrolled-group calculation only.

**Change one input** · A reconciled district roster identifies all residents meeting the definition, including nonparticipants. The service register covers all local providers.

**Population or unit described** · enrollees → residents in need. All other check inputs stay fixed.

**Revised reading** · Use the complete need roster with the qualifying service count. The result applies to the specified district and period.

Trace `district-calls-initial` (incomplete) → `district-calls-revised` (complete).

## Split roster

**Can the district compare credited time per resident after opening a satellite?**

The payroll extract supplies hours, a common workload standard and a district allocation for each shared appointment. Both periods use the same resident boundaries and full-time equivalents.

| Competing reading | Initially | After the change |
|---|---|---|
| The workforce input ratios can be compared. | selected | rejected |
| A shared appointment could have been double counted. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Requirements | hours, standard, allocation | hours, standard, allocation | pass → fail |
| Population | full time equivalents | full time equivalents | pass (unchanged) |

**Why these senses matter**

- Requirements · [workforce allocation](../../tables/entries/health-workforce-density.md) — A shared schedule must be apportioned before calculating local supply.
- Population · [full time equivalent](../../tables/entries/health-workforce-density.md) — The requested comparison concerns credited time.
- Context · [allocation](../../tables/entries/operational-resource-capacity-demand.md) — Provider time is divided between the two service sites.

**Initial reading** · The stated allocation records support the comparison of credited time.

**Change one input** · An audit shows the allocation column was a site list. Each site received the entire shared workload.

**Provisions or evidence in the record** · hours, standard, allocation → hours, standard. All other check inputs stay fixed.

**Revised reading** · Reconstruct the split before comparing local ratios. The system-wide headcount can still be reported separately.

Trace `split-roster-initial` (complete) → `split-roster-revised` (incomplete).

## Reception desk

**Does the new desk provide the two-way language support promised at registration?**

The service offers a translated notice but no live exchange. Its usage report identifies the language of the notice only. The promise covers visitors who need a spoken exchange in that language.

| Competing reading | Initially | After the change |
|---|---|---|
| The desk documents two-way support for the intended visitors. | rejected | unresolved |
| A written notice alone cannot cover a conversation. | selected | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Requirements | notice | question, answer | fail → pass |
| Population | notice readers | visitors needing spoken support | fail (unchanged) |

**Why these senses matter**

- Requirements · [interaction coverage](../../tables/entries/interpreting-translation.md) — Visitors must be able to ask and receive a reply through the service.
- Population · [target modality](../../tables/entries/interpreting-translation.md) — The readership of a translated sheet differs from the promised group.
- Context · [audience design](../../tables/entries/bilingual-repertoire.md) — Communication design depends on the intended participant.

**Initial reading** · The report covers a different audience and supplies no evidence of interpreted turns.

**Change one input** · The desk adds an interpreter and a complete two-way exchange is documented. Reporting still covers notice readers only.

**Provisions or evidence in the record** · notice → notice, question, answer. All other check inputs stay fixed.

**Revised reading** · Two-way support now exists in the documented exchange. The reach claim for the intended group remains open.

Trace `reception-desk-initial` (incomplete) → `reception-desk-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
