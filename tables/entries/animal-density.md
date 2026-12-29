# Animal abundance and density

Status: candidate anchor entry

## Orientation

Abundance is the number in a population within a space and period. Density relates that number to area or volume. An observed count per route can change with visibility, survey width or coverage even when population density stays constant.

**Which area belongs under a count of animals?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `population-abundance` | How many animals belong to the population? | individuals in the stated population |
| `survey-footprint` | Where could observations contribute to this count? | area actually searched or represented |
| `effective-strip-width` | What fully observed width would yield the expected count? | detectability with distance from a transect |
| `population-density` | How many animals correspond to a unit of space? | population size per area or volume |
| `abundance-index` | What assumptions allow comparison of the index over time? | relative count under a consistent observation process |

## Root factorization

```text
animal-density
  := individuals in the stated population
   x area actually searched or represented
   x detectability with distance from a transect
   x population size per area or volume
   x relative count under a consistent observation process
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Counts per kilometer and animals per square kilometer | a route and a count | Identify the searched width and the correction for missed animals before assigning an area density. |

## Dependencies and stopping boundary

Area is geometric. A defensible density estimate also relates the sampled footprint and detection process to the target animal population.

## Selection procedure

**Worked example** · Two teams each record 20 deer on a two-kilometer walk. One team can see twice as far from the route.

Compare detection distances and overlap before interpreting the equal route counts as equal densities.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Transect summary | Show the searched area beside route length and sightings. |

## Failure signs

A route length is used as though it were an area.

## Cross-references

- [Geometric Measure](geometric-measure.md)
- [Population, Sample, Estimand, Estimate, and Generalization](sampling-generalization.md)
- [Site occupancy and imperfect detection](site-occupancy.md)

## Sources and provenance

- [Abundance: Population size and density estimation](https://pubs.usgs.gov/publication/70186434) · pubs.usgs.gov
- [A hierarchical model combining distance sampling and time removal to estimate detection probability during avian point counts — U.S. Geological Survey](https://www.usgs.gov/publications/a-hierarchical-model-combining-distance-sampling-and-time-removal-estimate-detection) · www.usgs.gov

The example is synthetic. The choice of distinctions and their application are editorial.
