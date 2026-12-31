# Home range and intensity of space use

Status: candidate anchor entry

## Orientation

A home range concerns the area used in ordinary activities during a stated period. An estimated boundary summarizes locations under a method and coverage level. Uneven observation or an occasional excursion can change its shape.

**What does a boundary around an animal's locations represent?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `relocation-sample` | Which locations represent the observation period? | position fixes with dates and accuracy |
| `utilization-distribution` | Where is estimated use concentrated? | relative intensity of use across space |
| `range-contour` | How much estimated use falls inside the boundary? | level specifying the displayed region |
| `core-area` | Which area supports unusually frequent use? | region of concentrated regular use |
| `range-excursion` | How much does an unusual trip affect the estimate? | infrequent movement beyond regular activity |

## Root factorization

```text
animal-home-range
  := position fixes with dates and accuracy
   x relative intensity of use across space
   x level specifying the displayed region
   x region of concentrated regular use
   x infrequent movement beyond regular activity
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| A home range and a defended territory | a bounded area occupied by an animal | Look for evidence of defense in addition to occupancy and repeated use. |

## Dependencies and stopping boundary

Spatial grain describes observation resolution. The range estimate also depends on time coverage, positional uncertainty and the rule used to draw the boundary.

## Selection procedure

**Worked example** · A fox visits a distant field once. A polygon joining all outer points encloses a lake the fox never crossed.

Show the fixes and compare a use-based contour with the outer polygon. Avoid claiming use of every enclosed point.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Location cloud | Label the tracking period and show how the contour was derived. |

## Failure signs

Every square inside a drawn polygon is assigned equal intensity of use.

## Cross-references

- [Ecological scale and disturbance regime](ecological-disturbance.md)
- [Motion Measure](motion-measure.md)
- [Habitat use and resource selection](resource-selection.md)

## Sources and provenance

- [Autocorrelation of location estimates and the analysis of radiotracking data — U.S. Geological Survey](https://www.usgs.gov/publications/autocorrelation-location-estimates-and-analysis-radiotracking-data) · www.usgs.gov
- [Accounting for location uncertainty in azimuthaltelemetry data improves ecological inference](https://pubs.usgs.gov/publication/70206134) · pubs.usgs.gov
- [Estimated home ranges can misrepresent habitat relationships on patchy landscapes — U.S. Geological Survey](https://www.usgs.gov/publications/estimated-home-ranges-can-misrepresent-habitat-relationships-patchy-landscapes) · www.usgs.gov

The example is synthetic. The choice of distinctions and their application are editorial.
