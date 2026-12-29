# Travel time reliability and planning time

Status: candidate anchor entry

## Orientation

A travel time distribution describes repeated trips over a defined route and period. A high percentile gives a planning time for a stated fraction of the observed trips. A buffer can be expressed relative to a specified typical time. The mean alone conceals long delays.

**How much time should a reliability summary allow beyond a typical trip?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `trip-definition` | Which trips enter the travel-time distribution? | origin, destination, direction and departure band |
| `typical-trip-time` | What describes ordinary travel for this report? | selected mean or median time |
| `planning-percentile` | How long did the selected share of trips take at most? | travel time reached by a chosen cumulative share |
| `travel-time-buffer` | How many minutes separate the planning and usual values? | extra time above a reference trip |
| `planning-time-index` | How large is the planning time against an uncongested reference? | planning percentile relative to free-flow time |

## Root factorization

```text
travel-time-reliability
  := origin, destination, direction and departure band
   x selected mean or median time
   x travel time reached by a chosen cumulative share
   x extra time above a reference trip
   x planning percentile relative to free-flow time
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| A faster typical trip and a more predictable trip | an improved time summary | Compare the upper part of the distribution and the chosen buffer alongside the center. |

## Dependencies and stopping boundary

A quantile locates a point in a distribution. Travel reliability also fixes the repeated journey, departure conditions and reference time. An empirical percentile offers no guarantee about a particular trip.

## Selection procedure

**Worked example** · The mean commute falls from 30 to 25 minutes while its 95th percentile rises from 40 to 45.

The mean-based buffer grows from ten to twenty minutes. Faster average travel coexists with a longer upper tail.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Commute comparison | Publish the route definition and planning percentile with the typical time. |

## Failure signs

A shorter average is used to promise fewer long delays.

## Cross-references

- [Mean, Median, Quantile, Variance, Standard Deviation, Standard Error, and Confidence Interval](statistical-summary-interval.md)
- [Instant, Duration, Interval, Deadline, and Schedule](temporal-organization.md)
- [Transit headway and service regularity](transit-headway.md)

## Sources and provenance

- [FHWA, travel time reliability](https://ops.fhwa.dot.gov/publications/tt_reliability/TTR_Report.htm) · ops.fhwa.dot.gov
- [FHWA, incorporating reliability in congestion management](https://ops.fhwa.dot.gov/publications/fhwahop14034/ch2.htm) · ops.fhwa.dot.gov

The example is synthetic. The choice of distinctions and their application are editorial.
