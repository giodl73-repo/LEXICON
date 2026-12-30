# Thermal mass and the timing of a temperature peak

Status: candidate anchor entry

## Orientation

An exposed mass can take up heat when a room warms and release it later. Capacity, surface coupling, the duration of heating and a later opportunity to cool determine how much of the mass participates. A lower afternoon peak can accompany a warmer evening. Compare matched cycles and the full temperature history.

**Can a thick floor keep a room cooler in the afternoon?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `accessible-mass` | Which material exchanges heat with the room over this cycle? | participating thermal mass |
| `storage-capacity` | How much heat corresponds to a temperature rise? | effective heat capacity |
| `thermal-coupling` | How readily can heat enter and leave the mass? | surface and transfer conditions |
| `peak-lag` | When does the temperature maximum occur? | timing shift |
| `cycle-reset` | How much stored heat leaves before the next cycle? | recovery between gains |

## Root factorization

```text
building-thermal-mass
  := participating thermal mass
   x effective heat capacity
   x surface and transfer conditions
   x timing shift
   x recovery between gains
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Thermal mass and insulation | both can slow a temperature change | Separate energy stored during the cycle from resistance to heat passing through a boundary. |

## Dependencies and stopping boundary

An observed peak shift alone cannot establish energy savings. An uncooled mass can carry yesterday’s heat into today.

## Selection procedure

**Worked example** · Two matched rooms receive the same afternoon sun. One has an exposed slab and peaks two hours later.

Compare the evening curves and starting temperatures on successive days. A delayed peak is useful only relative to the occupancy and cooling plan.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Material catalog | Ask when stored heat is released and whether the next cycle starts from a comparable state. |

## Failure signs

A report infers lower daily heat gain from one cooler afternoon reading.

## Cross-references

- [Thermal Quantity](thermal-quantity.md)
- [Building energy use intensity and floor area](building-energy-intensity.md)
- [Peak reduction, load shifting and energy savings](load-shifting.md)
- [Thermal bridges and whole-wall performance](thermal-bridge.md)

## Sources and provenance

- [US Department of Energy, guide to passive solar home design](https://www.energy.gov/sites/prod/files/guide_to_passive_solar_home_design.pdf) · www.energy.gov
- [Energy Education, thermal mass](https://energyeducation.ca/encyclopedia/Thermal_mass) · energyeducation.ca

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
