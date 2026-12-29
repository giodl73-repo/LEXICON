# Snow depth and snow water equivalent

Status: candidate anchor entry

## Orientation

Snow water equivalent expresses the liquid water stored in snow as an equivalent depth over the same area. It depends on snow depth and bulk density relative to water. A change in snow depth alone can reflect compaction.

**How much liquid water does a snowpack contain?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `snow-column-depth` | How deep is the snow column? | surface to ground distance |
| `bulk-snow-density` | How much mass occupies the column volume? | mass per bulk snow volume |
| `water-equivalent-depth` | What water depth represents that mass? | snow mass per area and water density |
| `snow-course-average` | Which ground area can the measurements represent? | sample locations and spatial support |
| `snowpack-compaction` | Could settling account for the observed thinning? | depth change at a given mass |

## Root factorization

```text
snow-water-equivalent
  := surface to ground distance
   x mass per bulk snow volume
   x snow mass per area and water density
   x sample locations and spatial support
   x depth change at a given mass
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Snow loss and settling | a shallower pack | Compare water equivalent before and after the depth change. Equal water equivalent can coexist with less depth. |

## Dependencies and stopping boundary

Units describe the conversion of length measures. The conversion from snow depth to water equivalent also requires a density ratio. Forecasting runoff requires additional inputs and losses.

## Selection procedure

**Worked example** · A 40 centimeter snow column has a bulk density equal to one quarter the density of water. A second 20 centimeter column has half the density of water.

Both contain ten centimeters of water equivalent. Compare the masses over equal ground areas.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Snow depth reading | Recover stored mass per area before treating a change as meltwater release. |

## Failure signs

A halving of snow depth is reported as a halving of stored water without checking density.

## Cross-references

- [Quantity Value, Numerical Value, Unit, Dimension, and Conversion](quantity-value-unit-conversion.md)
- [Geometric Measure](geometric-measure.md)
- [Storm hydrographs and event runoff](storm-hydrograph.md)

## Sources and provenance

- [Interactive Map Glossary](https://www.nrcs.usda.gov/sites/default/files/2023-03/iMap_Glossary.pdf#page=1) · www.nrcs.usda.gov
- [Climate Glossary — Natural Resources Conservation Service](https://www.nrcs.usda.gov/resources/education-and-teaching-materials/climate-glossary) · www.nrcs.usda.gov
- [USDA NRCS, SNOTEL and snow course overview](https://www.nrcs.usda.gov/sites/default/files/2024-02/CA_Water%20Supply%20Outlook%20Report-Feb%202024.pdf#page=25) · www.nrcs.usda.gov

The example is synthetic. The choice of distinctions and their application are editorial.
