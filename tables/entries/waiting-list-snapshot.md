# Ongoing and completed waiting intervals

Status: candidate anchor entry

## Orientation

A snapshot captures pathways still open at a cutoff and their ages so far. A completion report follows pathways closing during a period and their completed durations. Long waits can appear in many successive snapshots before entering a completion report once.

**Whose wait enters a month-end snapshot?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `open-pathway` | Which waits continue at the cutoff? | start observed and no qualifying stop by cutoff |
| `snapshot-age` | How old is each continuing wait? | elapsed time from start to cutoff |
| `completed-interval` | Which waits have a known final duration? | time from start to qualifying stop |
| `completion-cohort` | Which completed pathways enter this month's report? | qualifying stops inside a period |
| `snapshot-persistence` | How many snapshots contain the same open wait? | repeated appearances across cutoffs |

## Root factorization

```text
waiting-list-snapshot
  := start observed and no qualifying stop by cutoff
   x elapsed time from start to cutoff
   x time from start to qualifying stop
   x qualifying stops inside a period
   x repeated appearances across cutoffs
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| A rising open-list age and a longer completed wait | a larger number of elapsed days | Separate unresolved intervals at cutoff from the intervals that closed this month. |

## Dependencies and stopping boundary

A backlog gives the stock of waiting work. Its age distribution and the distribution of completed intervals depend on different selection events.

## Selection procedure

**Worked example** · A wait beginning on April 1 remains open on April 30 and ends on May 10.

Include its elapsed age in April's closing snapshot and its final duration in May's completion cohort.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Monthly queue chart | Label the cutoff or the closing window used to select the records. |

## Failure signs

A month-end age is substituted for the eventual duration of a still-open pathway.

## Cross-references

- [Capacity bottleneck and queue](bottleneck-queue.md)
- [Instant, Duration, Interval, Deadline, and Schedule](temporal-organization.md)
- [People and pathways on a waiting list](waiting-pathway-count.md)

## Sources and provenance

- [NHS England, definitions and methods for waiting times](https://www.england.nhs.uk/statistics/statistical-work-areas/rtt-waiting-times/rtt-statistics-user-guidance/) · www.england.nhs.uk
- [NHS England, recording and reporting referral to treatment waiting times](https://www.england.nhs.uk/statistics/wp-content/uploads/sites/2/2023/10/20231020-Recording-and-Reporting-guidance-October-2023-Choice-Update-Final.pdf#page=7) · www.england.nhs.uk

The example is synthetic. The choice of distinctions and their application are editorial.
