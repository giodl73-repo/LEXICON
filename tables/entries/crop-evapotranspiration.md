# Reference and crop evapotranspiration

Status: candidate anchor entry

## Orientation

Evapotranspiration combines evaporation and plant transpiration. A reference value represents a standardized surface under the prevailing weather. A crop coefficient can adapt that value to a crop and stage under stated conditions. Actual loss can depart from that estimate.

**Which surface does this water-loss estimate describe?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `surface-evaporation` | Which losses come directly from surfaces? | water vapor from soil and wet surfaces |
| `crop-transpiration` | What portion passes through the crop? | water vapor leaving through plants |
| `reference-evapotranspiration` | Which reference convention generated the number? | weather-driven loss from a standard surface |
| `crop-coefficient` | What multiplier describes the specified crop stage? | stage-dependent relation to the reference |
| `actual-evapotranspiration` | What evidence accounts for local limitations? | realized loss under field conditions |

## Root factorization

```text
crop-evapotranspiration
  := water vapor from soil and wet surfaces
   x water vapor leaving through plants
   x weather-driven loss from a standard surface
   x stage-dependent relation to the reference
   x realized loss under field conditions
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Crop demand under standard conditions and actual water loss | a depth per unit time | Check the surface assumption and whether water or other constraints were represented. |

## Dependencies and stopping boundary

A model relates observations to a representation. The evapotranspiration distinction identifies which surface and water conditions that representation stands for.

## Selection procedure

**Worked example** · A reference depth of five millimeters and a coefficient of 0.8 imply four millimeters for the standard crop condition.

Report four as a modeled crop depth. An observation of actual loss requires information about field conditions.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Weather service table | Label reference, standard crop and realized values independently. |

## Failure signs

A station's reference reading is copied into a ledger as measured crop consumption.

## Cross-references

- [Thermal Quantity](thermal-quantity.md)
- [Model, Representation, and Simulation](model-representation-simulation.md)
- [Available water capacity and root-zone depletion](available-soil-water.md)

## Sources and provenance

- [FAO, introduction to evapotranspiration](https://www.fao.org/4/X0490E/x0490e04.htm) · www.fao.org
- [FAO, crop evapotranspiration under standard conditions](https://www.fao.org/4/X0490E/x0490e0b.htm) · www.fao.org
- [Evapotranspiration-based irrigation scheduling or water-balance method — UMN Extension](https://extension.umn.edu/natural-resources/conservation/agricultural-soil-and-water/irrigation/evapotranspiration-based-irrigation-scheduling-or-water-balance-method) · extension.umn.edu

The example is synthetic. The choice of distinctions and their application are editorial.
