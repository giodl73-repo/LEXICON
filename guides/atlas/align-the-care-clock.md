# Did the service really shorten the wait?

[Lexicon Atlas](INDEX.md) · Candidate Factor Guide · `align-the-care-clock`

**For whom** · A reviewer comparing two administrative reports on waiting for care.

Write down what opens the interval, what closes it and which people or pathways qualify. Use the same comparison population on both sides, retaining unresolved and cancelled records under explicit rules.

## Reuse the checks

| Check | Input | Test | Criterion | Unit |
|---|---|---|---|---|
| Definition | Event or unit used in the new report | matches | Event or unit fixed by the comparison | — |
| Population | Departures found in the two reports | shares nothing with | Departures that invalidate this comparison | — |

**Where to stop** · An aligned measure supports a comparison of recorded waits. It cannot establish why the interval changed or whether a person benefited from care.

Each question below is a synthetic example. A failed check rules out that binding. An unknown input leaves a check open. The two readings are editorial judgments. A complete trace only means the listed checks passed.

## Earlier offer

**Did the new report establish a shorter wait to attendance?**

The first period measures twelve elapsed days from receipt to attendance. The second reports six from receipt to offer. Both use first referrals with the same eligibility and interruption rules.

| Competing reading | Initially | After the change |
|---|---|---|
| The second period measures a shorter attendance wait. | rejected | selected |
| The endpoint changed while actual attendance may be unchanged. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Definition | offer | attendance | fail → pass |
| Population | none found | eligibility change, interruption change | pass (unchanged) |

**Why these senses matter**

- Definition · [wait endpoint](../../tables/entries/care-waiting-time.md) — The requested interval ends when a person is seen.
- Population · [waiting eligibility](../../tables/entries/care-waiting-time.md) — The two periods retain the same population and interruption rules.
- Context · [referral receipt](../../tables/entries/care-handoff.md) — Receipt of the referral fixes a common start for both clocks.

**Initial reading** · The six days measure an offer. The comparison cannot yet support a conclusion about attendance.

**Change one input** · A timestamp audit confirms that the six-day field actually uses attendance. Only its heading was wrong.

**Event or unit used in the new report** · offer → attendance. All other check inputs stay fixed.

**Revised reading** · The second period records six fewer elapsed days to attendance for this comparison. The cause remains open.

Trace `earlier-offer-initial` (incomplete) → `earlier-offer-revised` (complete).

## June list

**Can the two teams compare the age of open waits on June 30?**

Both teams describe open pathways. The east extract ends June 30. A west note says June 23 and includes no information for the final week.

| Competing reading | Initially | After the change |
|---|---|---|
| The extracts support a June 30 age comparison. | rejected | selected |
| The two snapshots may describe different cutoffs. | selected | rejected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Definition | open pathways | open pathways | pass (unchanged) |
| Population | different cutoff | different cutoff, missing starts | fail → pass |

**Why these senses matter**

- Definition · [open pathway](../../tables/entries/waiting-list-snapshot.md) — Both reports select intervals without a qualifying stop.
- Population · [snapshot age](../../tables/entries/waiting-list-snapshot.md) — A common date makes the elapsed ages commensurate.
- Context · [waiting backlog](../../tables/entries/bottleneck-queue.md) — The snapshot concerns work still waiting on a particular date.

**Initial reading** · The populations have the same definition but the cutoff differs.

**Change one input** · West supplies the final June 30 snapshot with the original start dates intact.

**Departures found in the two reports** · different cutoff → none found. All other check inputs stay fixed.

**Revised reading** · Both extracts now support the age comparison for open pathways at month end.

Trace `june-list-initial` (incomplete) → `june-list-revised` (complete).

## Friday ledger

**Is the Friday attendance count comparable with last month's count?**

Both extracts initially select attended slots only. The scheduler records replacement links and separates cancellations. The reporting rule excludes unresolved statuses.

| Competing reading | Initially | After the change |
|---|---|---|
| Both monthly counts describe attended encounters. | selected | rejected |
| A later extract might include reservations regardless of outcome. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Definition | attended slots | attended slots | pass → fail |
| Population | none found | duplicate replacements, unknown statuses | pass (unchanged) |

**Why these senses matter**

- Definition · [recorded attendance](../../tables/entries/appointment-disposition.md) — The reported event is actual attendance.
- Population · [replacement booking](../../tables/entries/appointment-disposition.md) — The linked records permit one final disposition per booking.
- Context · [health service](../../tables/entries/care-health-service-provider-recipient-pathway-continuity.md) — A reservation is distinct from receipt of the service.

**Initial reading** · The stated filters support comparison of attendance counts.

**Change one input** · A query review finds that Friday's status filter was removed, allowing cancelled reservations into the total.

**Event or unit used in the new report** · attended slots → all bookings. All other check inputs stay fixed.

**Revised reading** · Restore the attendance filter before comparing months. The new extract measures bookings.

Trace `friday-ledger-initial` (complete) → `friday-ledger-revised` (incomplete).

## Shared register

**Do the service totals establish the number of distinct people waiting across the district?**

The district adds two counts of active pathways. It has no cross-service person links and no information about overlap. Both lists use the same cutoff.

| Competing reading | Initially | After the change |
|---|---|---|
| The sum equals the district's distinct people count. | rejected | rejected |
| Some people may occur in both lists. | retained-option | selected |

| Check | Observed | Required | Initial → revised |
|---|---|---|---|
| Definition | pathways | people | fail (unchanged) |
| Population | **unknown** | cross-service duplicates, within-service duplicates | unresolved → fail |

**Why these senses matter**

- Definition · [distinct waiter count](../../tables/entries/waiting-pathway-count.md) — The requested district unit is a person with any wait.
- Population · [service overlap](../../tables/entries/waiting-pathway-count.md) — Cross-list linkage is needed to check repeated people.
- Context · [duplicate enumeration](../../tables/entries/census-coverage.md) — One individual can be counted more than once in a sum of service lists.

**Initial reading** · The sum describes pathways. The amount of overlap is unresolved.

**Change one input** · A linked summary confirms that some people appear in both services.

**Departures found in the two reports** · **unknown** → cross-service duplicates. All other check inputs stay fixed.

**Revised reading** · The overlap is now known to exist. The pathway sum cannot serve as the district's distinct people count.

Trace `shared-register-initial` (incomplete) → `shared-register-revised` (incomplete).

## Check the reasoning

For the first case, explain why two people could disagree. Identify one decisive fact. Transfer the same checks to the next case and predict which result will change before reading the revision.

Every trace follows the [observation and inference chain](../../tables/evidence/observation-inference-chain.md) through `f3-inference-observation`. The sense links are local inputs. They add no new canonical relations. Rebuild with `node tools/build_lexicon_atlas.js --check` to inspect the complete traces under `target/lexicon-atlas/traces`.
