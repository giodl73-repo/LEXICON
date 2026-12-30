# Water depth and hydrostatic pressure

Status: candidate anchor entry

## Orientation

For a still liquid of approximately uniform density, the pressure difference from the surface equals density times gravitational acceleration times vertical depth. Subtract the surface pressure from an absolute reading. A vented gauge referenced to the same atmosphere can supply the difference directly for an open tank.

**Can pressure at the bottom tell me how deep the water is?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `surface-pressure` | What pressure acts on the top surface? | reference pressure |
| `liquid-density` | Which density applies across the column? | mass per volume |
| `vertical-head` | How far below the surface is the sensing point? | vertical liquid height |
| `pressure-excess` | What pressure remains after subtracting the reference? | hydrostatic difference |
| `sensor-datum` | How far is the sensor above or below the required zero? | height correction |

## Root factorization

```text
hydrostatic-head
  := reference pressure
   x mass per volume
   x vertical liquid height
   x hydrostatic difference
   x height correction
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Absolute pressure and gauge pressure | a reading at one depth | Inspect which surface pressure has already been removed. Subtracting it twice creates a new error. |

## Dependencies and stopping boundary

A gauge measures height above its sensing point under the stated conditions. Converting that height to stored volume needs the tank shape.

## Selection procedure

**Worked example** · A low-cost depth sensor reads 9.81 kilopascals above the pressure at the water surface. Approximate density is 1,000 kilograms per cubic meter.

Divide 9,810 pascals by 1,000 times 9.81 in SI units to obtain one meter above the sensor. Compare with a marked staff and check the sensor offset.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Pressure conversion | Include the atmospheric reference and mounting height in a depth estimate. |

## Failure signs

A submerged absolute sensor appears to show changing water depth during a weather change.

## Cross-references

- [Matter and Load Measure](matter-load-measure.md)
- [Water-table change and groundwater storage](groundwater-storage.md)
- [Quantity Value, Numerical Value, Unit, Dimension, and Conversion](quantity-value-unit-conversion.md)
- [Buoyancy and the amount of fluid displaced](fluid-displacement.md)

## Sources and provenance

- [OpenStax, fluid mechanics](https://openstax.org/books/university-physics-volume-1/pages/14-summary) · openstax.org
- [LibreTexts, pressure and depth](https://phys.libretexts.org/Bookshelves/College_Physics/College_Physics_1e_%28OpenStax%29/11%3A_Fluid_Statics/11.04%3A_Variation_of_Pressure_with_Depth_in_a_Fluid) · phys.libretexts.org

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
