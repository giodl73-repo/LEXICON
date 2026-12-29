# Storm hydrographs and event runoff

Status: candidate anchor entry

## Orientation

A hydrograph shows flow through time at a location. Peak discharge describes the largest rate. Volume depends on the entire curve and the time interval. Separating storm runoff from pre-existing flow requires an additional choice.

**How much water passed the gauge during this storm response?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `hydrograph-rise` | When did the response start? | onset and increasing discharge |
| `peak-discharge` | How large was the highest rate? | maximum flow rate and time |
| `hydrograph-recession` | How long did the response persist? | declining flow after the peak |
| `event-flow-volume` | How much water crossed the section? | discharge integrated over an interval |
| `baseflow-separation` | What share is attributed to the event? | assumed underlying flow and event excess |

## Root factorization

```text
storm-hydrograph
  := onset and increasing discharge
   x maximum flow rate and time
   x declining flow after the peak
   x discharge integrated over an interval
   x assumed underlying flow and event excess
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Peak flow and event volume | one storm at a gauge | Compare a short steep peak with a lower sustained flow using the same time units. The larger peak can carry less total water. |

## Dependencies and stopping boundary

Stock and flow distinguishes rates from amounts. This question sets the event limits for the hydrograph. Partitioning water by physical origin needs additional evidence.

## Selection procedure

**Worked example** · One simplified hydrograph holds 10 cubic meters per second for an hour. Another holds 6 for two hours.

The first carries 36,000 cubic meters and the second 43,200. Compare these totals before attributing either volume to new rainfall.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Peak discharge bulletin | Use all intervals of the hydrograph for the stated volume. |

## Failure signs

The largest instantaneous rate is multiplied by the entire flood duration without checking the hydrograph.

## Cross-references

- [Stock, Flow, Accumulation, Balance, and Conservation](stock-flow-balance.md)
- [Instant, Duration, Interval, Deadline, and Schedule](temporal-organization.md)
- [Drainage divides and contributing area](drainage-area.md)

## Sources and provenance

- [How Much Water Flows During a Storm? — U.S. Geological Survey](https://www.usgs.gov/water-science-school/science/how-much-water-flows-during-a-storm) · www.usgs.gov
- [USGS, Watershed response and storm hydrographs](https://pubs.usgs.gov/of/1987/0210/report.pdf#page=57) · pubs.usgs.gov
- [Streamflow and the Water Cycle — U.S. Geological Survey](https://www.usgs.gov/water-science-school/science/streamflow-and-water-cycle) · www.usgs.gov

The example is synthetic. The choice of distinctions and their application are editorial.
