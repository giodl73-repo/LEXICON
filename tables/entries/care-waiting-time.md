# Waiting time and the care clock

Status: candidate anchor entry

## Orientation

A waiting-time measure chooses a starting event, a stopping event and a rule for interruptions. A service can shorten the reported interval by changing any of those choices. A referral, an offer and a completed appointment can carry different dates.

**Which two events delimit the waiting time?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `wait-origin` | What event starts elapsed time? | qualifying request, receipt or decision |
| `wait-endpoint` | What event closes the interval? | offer, attendance or other qualifying stop |
| `clock-interruption` | Which periods contribute to the reported duration? | paused periods and counting convention |
| `waiting-eligibility` | Whose recorded interval qualifies? | pathways entering the timed population |
| `elapsed-care-wait` | How many days does the rule count? | time between the defined events under the clock rule |

## Root factorization

```text
care-waiting-time
  := qualifying request, receipt or decision
   x offer, attendance or other qualifying stop
   x paused periods and counting convention
   x pathways entering the timed population
   x time between the defined events under the clock rule
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| An earlier offer and an earlier visit | a shorter reported delay | Match start and stop definitions, then inspect the actual attendance dates. |

## Dependencies and stopping boundary

A handoff identifies which party received a referral or responsibility. A waiting-time measure specifies which of those events the clock counts and how it treats intervening time.

## Selection procedure

**Worked example** · A request arrives on day 1, an offer is made on day 5 and the visit occurs on day 13.

Report four elapsed days to offer and twelve to attendance. Choose the endpoint named by the question.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Waiting-time headline | Print the start, stop and eligibility rules beside the comparison. |

## Failure signs

A change from attendance to first offer is presented as an eight-day reduction in time to be seen.

## Cross-references

- [Care referral and continuity handoff](care-handoff.md)
- [Instant, Duration, Interval, Deadline, and Schedule](temporal-organization.md)
- [Ongoing and completed waiting intervals](waiting-list-snapshot.md)

## Sources and provenance

- [NHS England, referral to treatment recording guidance, version 4.1](https://www.england.nhs.uk/aac/wp-content/uploads/sites/2/2024/02/Recording-and-reporting-referral-to-treatment-RTT-waiting-times-for-consultant-led-elective-care-v4-1.pdf#page=7) · www.england.nhs.uk
- [NHS England, definitions and methods for waiting times](https://www.england.nhs.uk/statistics/statistical-work-areas/rtt-waiting-times/rtt-statistics-user-guidance/) · www.england.nhs.uk

The example is synthetic. The choice of distinctions and their application are editorial.
