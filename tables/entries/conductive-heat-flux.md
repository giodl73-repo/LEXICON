# Conductive heat rate and heat flux

Status: candidate anchor entry

## Orientation

Heat transfer rate is energy per time. Heat flux is the rate per area across a surface. In a simple steady layer the flux depends on conductivity, thickness and the temperature difference, while total rate also scales with area.

**Did more heat cross the wall because it was larger or because each part transmitted more?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `conductive-heat-rate` | How many watts cross the surface? | energy conducted per unit time |
| `conductive-heat-flux` | How much crosses each square meter? | normal heat rate per surface area |
| `thermal-conductivity` | How readily does the material conduct under these conditions? | material response to a temperature gradient |
| `conduction-thickness` | How far does heat travel through the layer? | distance along the heat path |
| `thermal-gradient` | How steep is the temperature change across the material? | change in temperature along the path |

## Root factorization

```text
conductive-heat-flux
  := energy conducted per unit time
   x normal heat rate per surface area
   x material response to a temperature gradient
   x distance along the heat path
   x change in temperature along the path
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| High heat rate and high heat flux | more energy passing through a wall | Normalize by surface area and compare the temperature conditions before assigning a material difference. |

## Dependencies and stopping boundary

Heat transfer includes several mechanisms. A conductive flux comparison isolates the area basis and direction of one mechanism. Real assemblies may contain several paths.

## Selection procedure

**Worked example** · One panel conducts 60 watts over three square meters. Another conducts 80 over eight.

The fluxes are twenty and ten watts per square meter. The second panel carries more total heat at lower average flux.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Heat-loss diagram | Label arrows with watts or watts per square meter and identify their surface. |

## Failure signs

A larger total loss through a larger wall is described as proof of greater conductivity.

## Cross-references

- [Thermal Quantity](thermal-quantity.md)
- [Geometric Measure](geometric-measure.md)
- [Building energy use intensity and floor area](building-energy-intensity.md)

## Sources and provenance

- [Mechanisms of Heat Transfer - University Physics Volume 2 — OpenStax](https://openstax.org/books/university-physics-volume-2/pages/1-6-mechanisms-of-heat-transfer) · openstax.org
- [Conduction - College Physics — OpenStax](https://openstax.org/books/college-physics/pages/14-5-conduction) · openstax.org

The example is synthetic. The choice of distinctions and their application are editorial.
