# Intercropping and the land equivalent ratio

Status: candidate anchor entry

## Orientation

A partial land equivalent ratio divides one component's yield per mixed hectare by its comparable sole-crop yield per hectare. Summing the partial ratios estimates the separate land needed to match both outputs from one mixed hectare under those references.

**How much separate land would reproduce the yields of a mixture?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `mixed-component-yield` | How much did this crop contribute across the whole mixture? | one crop output per full mixed area |
| `sole-crop-reference` | What would the same crop yield alone? | corresponding output from comparable separate stands |
| `partial-land-equivalent` | What fraction of a sole hectare would match this output? | mixed contribution divided by sole yield |
| `total-land-equivalent` | How much separate land would match every component? | sum of the partial ratios |
| `benchmark-sensitivity` | Would another reference stand change the verdict? | changes under other sole-crop comparators |

## Root factorization

```text
land-equivalent-ratio
  := one crop output per full mixed area
   x corresponding output from comparable separate stands
   x mixed contribution divided by sole yield
   x sum of the partial ratios
   x changes under other sole-crop comparators
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| A higher combined mass and a land advantage | output from two crops grown together | Match each crop to its own sole-crop yield before adding the area equivalents. |

## Dependencies and stopping boundary

Intercropping identifies a practice. The land equivalent ratio asks how much reference land matches the resulting bundle. Prices and labor need their own comparison.

## Selection procedure

**Worked example** · Per hectare, the mixture produces three tonnes of grain and one of beans. Comparable sole yields are five and two.

Add 3 divided by 5 and 1 divided by 2 to obtain 1.1. Matching the bundle requires 1.1 separate hectares at those yields.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Mixture trial | State the sole yield beside every mixed component. |

## Failure signs

A yield measured on half the mixed plot is scaled to a full hectare for each crop independently.

## Cross-references

- [Agricultural rotation and diversification](crop-diversification.md)
- [Comparative Quantity](comparative-quantity.md)
- [Cropping intensity and physical land area](cropping-intensity.md)

## Sources and provenance

- [Intercropping and the land equivalent ratio](https://data.coaps.fsu.edu/pub/bellow/bellow%202004.pdf#page=66) · data.coaps.fsu.edu
- [University of Minnesota, intercropping perennial legumes and intermediate wheatgrass](https://sustainablecropping.umn.edu/sites/sustainablecropping.umn.edu/files/2025-07/IWG-LegumeIntercropping-Griffin-2025.pdf#page=4) · sustainablecropping.umn.edu

The example is synthetic. The choice of distinctions and their application are editorial.
