# General section loss and localized corrosion

Status: candidate anchor entry

## Orientation

Corrosion can reduce a broad area or concentrate loss at isolated locations. Mean thickness and minimum remaining thickness summarize different features. An inspection grid can miss a narrow pit between measurement points.

**Can an average thickness describe the deepest material loss?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `reference-thickness` | What provides the starting cross section? | original or prior thickness at a location |
| `distributed-section-loss` | How much loss is spread across the measured area? | reduction over a broad region |
| `localized-pit` | Where is loss concentrated? | concentrated depression with limited extent |
| `minimum-measured-thickness` | How thin is the least remaining material actually measured? | smallest value in the surveyed set |
| `inspection-resolution` | Which localized changes might escape the survey? | spacing, coverage and detection limits |

## Root factorization

```text
corrosion-distribution
  := original or prior thickness at a location
   x reduction over a broad region
   x concentrated depression with limited extent
   x smallest value in the surveyed set
   x spacing, coverage and detection limits
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Small average loss and small maximum loss | a thickness map | Inspect the minimum and survey coverage alongside the mean. A sparse grid can miss the location of greatest reduction. |

## Dependencies and stopping boundary

An asset condition describes observed state. The corrosion pattern connects spatial distribution and reference thickness to a loss estimate. A condition map alone cannot establish load capacity.

## Selection procedure

**Worked example** · A panel averages nine millimeters compared with an original ten. One recorded position measures five.

Report the one millimeter mean reduction alongside the five millimeter local reduction. Do not generalize either value beyond the sampled area.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Inspection map | Mark the reference surface, measurement spacing and local extremes. |

## Failure signs

A stable mean is taken as proof that no deeper localized loss occurred.

## Cross-references

- [Maintenance interval and intervention threshold](maintenance-threshold.md)
- [Infrastructure service and asset condition](infrastructure-service.md)
- [Creep and stress relaxation](creep-relaxation.md)

## Sources and provenance

- [FHWA, corrosion-related durability and maintenance](https://highways.fhwa.dot.gov/sites/fhwa.dot.gov/files/2022-09/FHWA-HRT-22-090.pdf#page=18) · highways.fhwa.dot.gov
- [FHWA, tunnel inspection manual](https://www.fhwa.dot.gov/bridge/tunnel/inspectman.pdf#page=68) · www.fhwa.dot.gov

The example is synthetic. The choice of distinctions and their application are editorial.
