# Could this total fit the underlying service records?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `reconcile-a-service-count`

**For whom** · A hospital analyst reviewing a surprising utilization figure.

Determine whether each row represents a distinct encounter, day, bed or discharge. Reconstruct an upper bound from the roster or calendar, then test the reported figure against that bound on the same basis.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Unit | Unit in the submitted total | matches | Unit required in the audit | — |
| Ceiling | Submitted count | is at most | Largest count allowed by the reconciled roster | units |

**Where to stop** · A feasible count can still be wrong. The upper bounds here come from each fictional ledger and apply only to its stated reporting rule.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## West ward

**Can the west ward report six vacant operational places at noon?**

The board reports six vacant operational beds. The signed roster supports twenty places and eighteen of those are occupied at noon. The audit accepts a count no larger than the resulting two vacancies.

| Competing reading | Initially | After the change |
|---|---|---|
| Six vacancies fit the signed roster. | rejected | selected |
| The board may include places outside staffed capacity. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Unit | vacant operational beds | vacant operational beds | pass (unchanged) |
| Ceiling | 6 | 2 | fail → pass |

**Why these senses matter**

- Unit · [vacant operational bed](../../tables/entries/staffed-hospital-beds.md) — The audit concerns operable vacancies in this service.
- Ceiling · [staffed bed capacity](../../tables/entries/staffed-hospital-beds.md) — The roster limits vacancies after occupied places are deducted.
- Context · [capacity](../../tables/entries/operational-resource-capacity-demand.md) — Resources constrain the number of places the ward can operate.

**Initial reading** · Six exceeds the roster-based ceiling by four places.

**Change one input** · The supervisor supplies an omitted noon staffing sheet covering four additional equipped, empty places. The audit ceiling rises to six.

**Largest count allowed by the reconciled roster** · 2 → 6. All other check inputs stay fixed.

**Revised reading** · The six vacancies now fit the reconciled roster. Retain the additional sheet with the census.

Trace `west-ward-initial` (incomplete) → `west-ward-revised` (complete).

## Three nights

**Can 28 occupied bed-days fit the three midnight returns?**

The unit has ten staffed beds on each of three nights. Its summary reports 28 occupied bed-days, all defined at midnight. The audit checks the ceiling before calculating a ratio.

| Competing reading | Initially | After the change |
|---|---|---|
| The total is possible under the stated census. | selected | rejected |
| A missed closure could make the total impossible. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Unit | midnight bed days | midnight bed days | pass (unchanged) |
| Ceiling | 28 | 30 | pass → fail |

**Why these senses matter**

- Unit · [bed census convention](../../tables/entries/hospital-bed-occupancy.md) — The census definition fixes how multiple users of one bed are handled.
- Ceiling · [available bed days](../../tables/entries/hospital-bed-occupancy.md) — Ten places for three nights supply thirty available bed-days.
- Context · [utilization](../../tables/entries/operational-resource-capacity-demand.md) — Utilization must refer to capacity available over the same window.

**Initial reading** · The reported 28 is feasible against the recorded 30 bed-days.

**Change one input** · A signed return removes four closed places from the final night. Available bed-days fall to 26.

**Largest count allowed by the reconciled roster** · 30 → 26. All other check inputs stay fixed.

**Revised reading** · Investigate the excess of two before reporting a ratio under this one-count-per-night convention.

Trace `three-nights-initial` (complete) → `three-nights-revised` (incomplete).

## Short stays

**Can the listed duration sum be used for the discharge-based mean?**

Three completed stays have verified elapsed lengths of two, three and four nights. The submitted sum of nine is labeled calendar bed-days for the month. The audit requires nights belonging to those three discharges.

| Competing reading | Initially | After the change |
|---|---|---|
| Nine can be used as the submitted numerator. | unresolved | selected |
| The matching number may represent another cohort. | retained-option | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Unit | calendar bed days | discharged stay nights | fail → pass |
| Ceiling | 9 | 9 | pass (unchanged) |

**Why these senses matter**

- Unit · [discharge denominator](../../tables/entries/inpatient-length-of-stay.md) — The numerator must follow the selected discharge cohort.
- Ceiling · [stay day convention](../../tables/entries/inpatient-length-of-stay.md) — The three verified stays can supply no more than nine nights in total.
- Context · [duration](../../tables/entries/temporal-organization.md) — Each duration is measured between the selected admission and discharge.

**Initial reading** · The number is plausible, but the calendar label leaves the accounting basis unresolved.

**Change one input** · A linked report identifies the nine as the full stay nights of these exact discharges. The export heading was stale.

**Unit in the submitted total** · calendar bed days → discharged stay nights. All other check inputs stay fixed.

**Revised reading** · Use nine nights over three discharges for a mean of three under this rule.

Trace `short-stays-initial` (incomplete) → `short-stays-revised` (complete).

## Desk register

**Do 18 listed items support a report of 18 distinct visits?**

A register lists eighteen service lines and twelve distinct encounter identifiers. The unit allows at most one visit per identifier and wants a count of encounters.

| Competing reading | Initially | After the change |
|---|---|---|
| The submitted eighteen is an acceptable visit count. | rejected | rejected |
| The submission counts components and exceeds the encounter ceiling. | selected | retained-option |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Unit | service lines | encounters | fail (unchanged) |
| Ceiling | 18 | 12 | fail → pass |

**Why these senses matter**

- Unit · [service line](../../tables/entries/outpatient-encounter.md) — A service line can share a visit with another line.
- Ceiling · [encounter grouping](../../tables/entries/outpatient-encounter.md) — Twelve identifiers bound the number of visits under this rule.
- Context · [duplicate enumeration](../../tables/entries/census-coverage.md) — Repeated counting within an encounter inflates the activity measure.

**Initial reading** · The unit and the numerical ceiling both conflict with the visit claim.

**Change one input** · The clerk submits twelve instead, using only the first twelve service lines and leaving their unit unchanged.

**Submitted count** · 18 → 12. All other check inputs stay fixed.

**Revised reading** · Twelve is numerically possible. A truncated line list still fails to demonstrate twelve distinct visits.

Trace `desk-register-initial` (incomplete) → `desk-register-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
