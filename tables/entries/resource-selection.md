# Habitat use and resource selection

Status: candidate anchor entry

## Orientation

Use describes recorded locations or time in a habitat. A selection comparison supplies an availability set representing the alternatives accessible at the relevant scale. Changing that set can change the direction of the comparison.

**Do animals use a habitat more than its availability would suggest?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `recorded-use` | How much use was observed in each class? | locations or durations in each habitat |
| `available-habitat` | What could the animal reasonably have used? | accessible alternatives under the study design |
| `selection-scale` | At what scale were alternatives sampled? | movement opportunity and spatial boundary |
| `selection-contrast` | Which classes receive disproportionate use? | use relative to availability |
| `availability-sensitivity` | Would another defensible boundary reverse the result? | change under other plausible choice sets |

## Root factorization

```text
resource-selection
  := locations or durations in each habitat
   x accessible alternatives under the study design
   x movement opportunity and spatial boundary
   x use relative to availability
   x change under other plausible choice sets
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Frequent use and positive selection | many observations in one habitat | Compare the fraction of use with the fraction available in the same choice set. |

## Dependencies and stopping boundary

A habitat describes an organism's surroundings. Selection is conditional on the accessible alternatives and a sampling design. The contrast alone cannot establish preference under all conditions.

## Selection procedure

**Worked example** · Meadow accounts for 60 percent of locations but 80 percent of accessible land. Forest accounts for the rest.

Meadow has the larger use count and the smaller use-to-availability ratio. Inspect the access boundary before interpreting selection.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Habitat use chart | Show availability at the same scale beside each share of use. |

## Failure signs

The most frequently visited habitat is labeled the most strongly selected.

## Cross-references

- [Ecosystem, Habitat, Ecological Niche, Food Web, and Ecological Interdependence](ecosystem-habitat-niche-food-web-interdependence.md)
- [Population, Sample, Estimand, Estimate, and Generalization](sampling-generalization.md)
- [Home range and intensity of space use](animal-home-range.md)

## Sources and provenance

- [Practical guidance on characterizing availability in resource selection functions under a use-availability design — U.S. Geological Survey](https://www.usgs.gov/publications/practical-guidance-characterizing-availability-resource-selection-functions-under-a) · www.usgs.gov
- [Estimated home ranges can misrepresent habitat relationships on patchy landscapes — U.S. Geological Survey](https://www.usgs.gov/publications/estimated-home-ranges-can-misrepresent-habitat-relationships-patchy-landscapes) · www.usgs.gov

The example is synthetic. The choice of distinctions and their application are editorial.
