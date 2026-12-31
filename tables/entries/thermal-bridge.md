# Thermal bridges and whole-wall performance

Status: candidate anchor entry

## Orientation

Studs, slabs or other connections can provide easier heat-flow paths around insulating layers. A whole-wall assessment includes these paths. In a simplified parallel-path model with the same temperature difference, weight each path’s thermal transmittance by its area fraction, sum and then invert for effective resistance.

**Why is the insulated wall worse than the insulation label?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `nominal-resistance` | Which individual layer or cavity does the label describe? | rated resistance |
| `bridge-path` | Where can heat bypass that insulating path? | conductive connection |
| `assembly-extent` | Which areas and junctions enter the comparison? | wall boundary |
| `parallel-conductance` | How do the separate paths contribute to total transfer? | area-weighted transmittance |
| `effective-resistance` | What resistance represents the combined heat flow? | reciprocal of assembly transmittance |

## Root factorization

```text
thermal-bridge
  := rated resistance
   x conductive connection
   x wall boundary
   x area-weighted transmittance
   x reciprocal of assembly transmittance
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Cavity resistance and assembly resistance | a wall slows heat flow | Trace a route through the framing as well as one through the insulated space. |

## Dependencies and stopping boundary

An air leak carries heat with moving air. A thermal bridge conducts through material. Complex junctions can require multidimensional modeling.

## Selection procedure

**Worked example** · A teaching panel has area-normalized resistance four over 80 percent of its area and one over the remaining 20 percent, in common units.

Average the reciprocals to get 0.4 in transmittance units. The effective resistance is 2.5, below the arithmetic resistance average of 3.4.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Insulation label | Reconstruct a combined resistance from the parallel heat paths. |

## Failure signs

The tender gives a wall credit for insulation performance across areas occupied by framing.

## Cross-references

- [Conductive heat rate and heat flux](conductive-heat-flux.md)
- [Building energy use intensity and floor area](building-energy-intensity.md)
- [Envelope leakage and planned ventilation](air-leakage-ventilation.md)
- [Thermal mass and the timing of a temperature peak](building-thermal-mass.md)

## Sources and provenance

- [US Department of Energy, high performance buildings](https://www.energy.gov/sites/prod/files/2013/11/f5/nationalbestpracticesmanual31545.pdf) · www.energy.gov
- [Building Science Corporation, analysis of high-R walls](https://buildingscience.com/sites/default/files/migrate/pdf/RR-1014_High-R_Walls_Pacific_Northwest.pdf) · buildingscience.com

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
