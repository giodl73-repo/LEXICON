# Boardings, linked journeys and passenger distance

Status: candidate anchor entry

## Orientation

An unlinked trip counts a boarding. A linked journey combines relevant legs of a passenger's trip. Passenger distance weights travel by the length of each ridden leg. A new transfer can change boardings without changing how many people reached a destination.

**How did a transfer change the reported number of passenger trips?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `transit-boarding` | How many times did passengers board? | entry onto a transit vehicle |
| `transfer-leg` | Which boardings continued a prior trip? | additional vehicle segment within a journey |
| `linked-passenger-journey` | How many origin-to-destination journeys were made? | legs grouped under a journey rule |
| `passenger-distance` | How far did all passengers travel in total? | sum of distances traveled by riders |
| `distinct-transit-rider` | How many different riders used the route? | individual using service in the reporting period |

## Root factorization

```text
transit-boardings
  := entry onto a transit vehicle
   x additional vehicle segment within a journey
   x legs grouped under a journey rule
   x sum of distances traveled by riders
   x individual using service in the reporting period
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Extra boardings and extra journeys | a higher trip count | Reconstruct the transfer relationship and retain the same origin and destination unit. |

## Dependencies and stopping boundary

A census count can deduplicate people. A transit account may legitimately credit more than one boarding or journey to the same person and distinguish distance from event count.

## Selection procedure

**Worked example** · Forty riders once traveled directly. They now board a feeder and a train on each one-way journey.

The count rises from forty to eighty boardings for the same forty journeys. No rider increase follows from that change alone.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Ridership total | Add the linkage convention and a transfer column. |

## Failure signs

A network redesign earns ridership growth solely by creating transfers.

## Cross-references

- [Census enumeration and coverage](census-coverage.md)
- [Motion Measure](motion-measure.md)
- [Transit headway and service regularity](transit-headway.md)

## Sources and provenance

- [Federal Transit Administration, National Transit Database glossary](https://www.transit.dot.gov/ntd/national-transit-database-ntd-glossary) · www.transit.dot.gov
- [Federal Transit Administration, monthly and weekly reporting manual](https://www.transit.dot.gov/sites/fta.dot.gov/files/2025-08/2025%20NTD%20Mthly-Wkly-Ref-Manual_20250828.pdf#page=30) · www.transit.dot.gov

The example is synthetic. The choice of distinctions and their application are editorial.
