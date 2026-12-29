# Seed dispersal and the seed shadow

Status: candidate anchor entry

## Orientation

Dispersal moves seeds away from the parent. A seed shadow describes the spatial distribution of deposition from a source. Seedling locations combine dispersal with the later filters of germination, survival and observation.

**How far did seeds travel from a particular source?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `seed-origin` | Which plant contributed the seed? | maternal source or source population |
| `dispersal-vector` | What transported the seed away? | agent carrying the seed |
| `primary-deposition` | Where did the seed first come to rest? | first destination after release |
| `secondary-dispersal` | Did another event shift the seed again? | movement after the first deposition |
| `seed-shadow` | How does deposition vary with distance and direction? | distribution of arrivals by location |

## Root factorization

```text
seed-dispersal
  := maternal source or source population
   x agent carrying the seed
   x first destination after release
   x movement after the first deposition
   x distribution of arrivals by location
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Seed shadow and seedling pattern | a cluster around an adult plant | Locate actual arrivals and separate later death or movement from the deposition pattern. |

## Dependencies and stopping boundary

Habitat affects establishment and movement. Seed dispersal connects a source to a destination before establishment is evaluated.

## Selection procedure

**Worked example** · A meadow edge receives seeds across a wide strip, but seedlings persist only beside a ditch.

Keep the arrival band wide. Compare later survival along the moisture gradient before inferring short transport.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Sapling map | Give seed arrivals and surviving seedlings distinct map symbols. |

## Failure signs

The furthest surviving seedling is treated as the furthest arrival.

## Cross-references

- [Ecosystem, Habitat, Ecological Niche, Food Web, and Ecological Interdependence](ecosystem-habitat-niche-food-web-interdependence.md)
- [Motion Measure](motion-measure.md)
- [Germination, emergence and recruitment](seedling-recruitment.md)

## Sources and provenance

- [USDA Forest Service, seed shadows and dispersal distance](https://research.fs.usda.gov/download/treesearch/24527.pdf#page=4) · research.fs.usda.gov
- [USDA Forest Service, seed production and dispersal in Sitka spruce](https://research.fs.usda.gov/silvics/sitka-spruce) · research.fs.usda.gov

The example is synthetic. The choice of distinctions and their application are editorial.
