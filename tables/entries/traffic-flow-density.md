# Traffic flow, density and speed

Status: candidate anchor entry

## Orientation

Flow counts vehicles passing a location per time. Density counts vehicles occupying road length at an instant or over a defined region. Under compatible averaging, flow is density times space-mean speed. The same flow can occur under different traffic conditions.

**Does the count crossing a point reveal how crowded the road is?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `traffic-section` | Which vehicles cross the observation line? | location and lanes of a count |
| `vehicle-flow-rate` | How many vehicles pass in an hour? | passages per unit of time |
| `vehicle-density` | How many vehicles occupy the segment? | vehicles per length of roadway |
| `space-mean-speed` | How fast are vehicles moving on that segment? | speed averaged over the vehicles present in space |
| `traffic-regime` | Does this flow correspond to light or congested conditions? | relationship of speed, density and flow |

## Root factorization

```text
traffic-flow-density
  := location and lanes of a count
   x passages per unit of time
   x vehicles per length of roadway
   x speed averaged over the vehicles present in space
   x relationship of speed, density and flow
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| A low flow and an empty road | few vehicles passing a detector | Compare occupancy or density and speed. Slow movement can coincide with a crowded segment. |

## Dependencies and stopping boundary

A queue describes accumulating work. A traffic state relates movement past a point to occupancy of a length and the speed of that movement.

## Selection procedure

**Worked example** · Two uniform streams carry 600 vehicles per hour per lane. One moves at 60 kilometers per hour and the other at 20.

The corresponding densities are ten and thirty vehicles per kilometer per lane. Equal flow leaves different spacing.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Hourly traffic count | Show speed and density on the same spatial and temporal basis. |

## Failure signs

A drop in detector counts is interpreted as a reduction in congestion without observing speed.

## Cross-references

- [Capacity bottleneck and queue](bottleneck-queue.md)
- [Motion Measure](motion-measure.md)
- [Travel time reliability and planning time](travel-time-reliability.md)

## Sources and provenance

- [FHWA, traffic congestion and bottlenecks](https://ops.fhwa.dot.gov/publications/fhwahop06006/fhwa_hop_06_006.pdf#page=167) · ops.fhwa.dot.gov
- [FHWA, freeway management and operations handbook](https://ops.fhwa.dot.gov/freewaymgmt/publications/frwy_mgmt_handbook/fmoh_complete_all.pdf#page=32) · ops.fhwa.dot.gov

The example is synthetic. The choice of distinctions and their application are editorial.
