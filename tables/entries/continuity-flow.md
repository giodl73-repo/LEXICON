# Flow through a narrowing pipe

Status: candidate anchor entry

## Orientation

For steady flow of an incompressible fluid through a full pipe with no branches or leaks, volume per time is constant across sections. This flow rate equals cross-sectional area times mean normal speed. Halving the area doubles the mean speed for the same flow. Halving the diameter of a circular pipe quarters the area.

**Why does the fluid speed up in a narrow section?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `flow-section` | Where is the cross-section taken? | area normal to the flow |
| `mean-normal-speed` | Which component carries material across that surface? | area-averaged normal velocity |
| `volume-flux` | How much volume passes per unit time? | area times mean speed |
| `continuity-conditions` | Can mass accumulate or escape between sections? | steady unbranched flow |
| `area-ratio` | How do the two cross-sections compare? | geometric scaling |

## Root factorization

```text
continuity-flow
  := area normal to the flow
   x area-averaged normal velocity
   x area times mean speed
   x steady unbranched flow
   x geometric scaling
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Speed and flow rate | fluid crosses an opening | Multiply mean normal speed by area before comparing the amounts passing two openings. |

## Dependencies and stopping boundary

Compressible flow requires accounting for density. Changing a pipe can alter the entire system’s flow, so hold the rate assumption explicit.

## Selection procedure

**Worked example** · A full pipe narrows from eight to four square centimeters. The upstream mean speed is one meter per second.

For the same incompressible flow, the downstream mean speed is two meters per second. The delivered volume per second remains unchanged.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Flow diagram | Connect a change of area to the required change of speed under a named balance. |

## Failure signs

An engineer halves the diameter and predicts only twice the speed at fixed flow.

## Cross-references

- [Stock, Flow, Accumulation, Balance, and Conservation](stock-flow-balance.md)
- [Motion Measure](motion-measure.md)
- [Geometric Measure](geometric-measure.md)
- [Water depth and hydrostatic pressure](hydrostatic-head.md)

## Sources and provenance

- [OpenStax, fluid dynamics](https://openstax.org/books/university-physics-volume-1/pages/14-5-fluid-dynamics) · openstax.org
- [LibreTexts, continuity equation](https://phys.libretexts.org/Courses/Prince_Georges_Community_College/General_Physics_I%3A_Classical_Mechanics/52%3A_Fluid_Dynamics/52.02%3A_The_Continuity_Equation) · phys.libretexts.org

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
