# Transit headway and service regularity

Status: candidate anchor entry

## Orientation

Headway is the interval between successive vehicles at a stop. A service can run its scheduled number of trips while departures cluster together. For passengers arriving independently and uniformly in time, longer gaps account for a disproportionate share of arrivals.

**Can the same number of departures produce longer passenger waits?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `scheduled-headway` | What spacing does the timetable promise? | planned interval between departures |
| `observed-headway` | When did vehicles arrive at the same stop? | actual gap between successive vehicles |
| `vehicle-bunching` | Where did vehicles form clusters? | short intervals alternating with large gaps |
| `passenger-waiting-exposure` | Which gaps affect the most passengers? | share of time or arrivals falling in each gap |
| `schedule-adherence` | How closely did a vehicle meet its published time? | deviation from a planned event time |

## Root factorization

```text
transit-headway
  := planned interval between departures
   x actual gap between successive vehicles
   x short intervals alternating with large gaps
   x share of time or arrivals falling in each gap
   x deviation from a planned event time
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Regular spacing and punctual departures | vehicles compared with a timetable | Compare intervals between actual arrivals separately from differences against scheduled times. |

## Dependencies and stopping boundary

A schedule sets planned times. A headway analysis compares adjacent events and connects their spacing to passenger exposure under stated arrival assumptions.

## Selection procedure

**Worked example** · A repeating service has gaps of five and fifteen minutes instead of ten and ten. Both cycles deliver two vehicles per twenty minutes.

Under uniform random arrivals, the mean wait is 6.25 minutes for the unequal gaps and five for the equal gaps, assuming room to board.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Frequency chart | Retain the sequence of gaps at each stop beside the hourly total. |

## Failure signs

An unchanged hourly bus count is taken to establish unchanged waiting time.

## Cross-references

- [Instant, Duration, Interval, Deadline, and Schedule](temporal-organization.md)
- [Capacity bottleneck and queue](bottleneck-queue.md)
- [Boardings, linked journeys and passenger distance](transit-boardings.md)

## Sources and provenance

- [Federal Transit Administration, evaluation of service regularity](https://www.transit.dot.gov/research-innovation/evaluation-introduction) · www.transit.dot.gov
- [US Department of Transportation, Wheels on the Bus implementation report](https://www.transportation.gov/sites/dot.gov/files/2026-05/FINAL_WOTB_ImplementationReport_Jan26%20508%20compliant.pdf#page=102) · www.transportation.gov
- [Federal Transit Administration, National Transit Database glossary](https://www.transit.dot.gov/ntd/national-transit-database-ntd-glossary) · www.transit.dot.gov

The example is synthetic. The choice of distinctions and their application are editorial.
