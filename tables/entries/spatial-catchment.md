# Spatial accessibility and catchment

Status: candidate anchor entry

## Orientation

A catchment groups origins that could reach or actually use a destination. Theoretical reach depends on a travel model. Observed use can also reflect choice, capacity, missing records and eligibility. A catchment changes when those assumptions change.

**Which travel assumptions determine a service area?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `travel-impedance` | Which burden is being measured along the network? | time, cost and travel mode |
| `service-area` | Which origins meet the stated access limit? | destination and cutoff |
| `observed-catchment` | Where do actual users come from? | recorded user origins and period |
| `catchment-overlap` | Which origins could use more than one site? | competing facilities and assignment rule |
| `catchment-sensitivity` | Which residents change classification when assumptions change? | timetable, threshold and population |

## Root factorization

```text
spatial-catchment
  := time, cost and travel mode
   x destination and cutoff
   x recorded user origins and period
   x competing facilities and assignment rule
   x timetable, threshold and population
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Modeled reach and observed demand | origins on a service map | Check whether the map was built from travel times or from actual visits. |

## Dependencies and stopping boundary

Effective access concerns the completion of an individual trip and service. This inquiry maps a specified set of travel assumptions across many origins.

## Selection procedure

**Worked example** · Two towns lie within a twenty-minute drive of a library. Only one has direct bus service. Borrower records are sparse in the other town.

Compare mode-specific travel times at opening hours with observed origins. Keep missing borrower addresses visible when drawing an observed boundary.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Travel time map | Compare potential users with observed origins and vary the access assumptions. |

## Failure signs

A car-based catchment is reported as covering all households irrespective of travel mode.

## Cross-references

- [Location, Region, Containment, Proximity, Route, and Network](spatial-operating-context.md)
- [Geographic Place, Environment, Weather, Climate, Earth System, and Environmental Change](geographic-place-environment-weather-climate-earth-system-environmental-change.md)

## Sources and provenance

- [Benchmarking Accessibility in Cities · ITF](https://www.itf-oecd.org/benchmarking-accessibility-cities) · itf-oecd.org
- [What does this tool measure? · ITF](https://www.itf-oecd.org/node/27057) · itf-oecd.org

The example is synthetic. The comparison is an editorial application of the cited material.
