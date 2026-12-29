# Pavement roughness and visible distress

Status: candidate anchor entry

## Orientation

A longitudinal profile records surface elevation along a path. A roughness index summarizes aspects of that profile through a defined response model. Cracking, rutting and structural condition can require different measurements. A smooth ride can coexist with visible distress.

**Which aspect of pavement condition does the ride measure capture?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `pavement-profile` | What surface path was recorded? | elevation along a measured wheel path |
| `ride-roughness` | How uneven is travel under the specified index? | modeled response to the longitudinal profile |
| `visible-distress` | Which observed defects are included in the survey? | recorded cracks and other surface defects |
| `rut-depth` | How is the depression measured across the pavement? | transverse depression in a wheel path |
| `segment-aggregation` | Which local variations disappear in the segment average? | length and lane used to report the measure |

## Root factorization

```text
pavement-roughness
  := elevation along a measured wheel path
   x modeled response to the longitudinal profile
   x recorded cracks and other surface defects
   x transverse depression in a wheel path
   x length and lane used to report the measure
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| A smooth profile and an undamaged surface | a favorable road report | Compare the longitudinal ride measure with a separate distress inventory for the same lane and length. |

## Dependencies and stopping boundary

Maintenance thresholds define when to consider action. Roughness describes one measured aspect of service and cannot by itself establish structural condition.

## Selection procedure

**Worked example** · A corridor has a low roughness index after resurfacing. A later survey finds localized cracks near a joint.

Keep the ride score and crack inventory as distinct observations. Neither automatically cancels the other.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Road condition map | Give each indicator a lane, segment and measurement method. |

## Failure signs

A favorable ride indicator is used to erase an independently reported defect.

## Cross-references

- [Maintenance interval and intervention threshold](maintenance-threshold.md)
- [Infrastructure service and asset condition](infrastructure-service.md)
- [Asset life cycles and preservation alternatives](asset-life-cycle-plan.md)

## Sources and provenance

- [FHWA, measuring pavement roughness](https://www.fhwa.dot.gov/ohim/hpmsmanl/appe.cfm?lv=true) · www.fhwa.dot.gov
- [FHWA, inertial profiling of pavements](https://infotechnology.fhwa.dot.gov/inertial-profiler-road-pavement/) · infotechnology.fhwa.dot.gov

The example is synthetic. The choice of distinctions and their application are editorial.
