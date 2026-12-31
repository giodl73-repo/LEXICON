# Land-cover transition matrix and net change

Status: candidate anchor entry

## Orientation

A transition matrix counts the area assigned to each pair of source and destination classes. Its diagonal records persistence. Opposing movements can cancel in the totals even when many locations change category.

**Can an unchanged total hide substantial land-cover turnover?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `initial-class-margin` | How much area started in each class? | area by class at the first date |
| `persistent-cover` | Which locations retain their category? | same class at both dates |
| `outgoing-transition` | Where did the former class go? | source class and different destination |
| `incoming-transition` | Where did the current class come from? | new class and former source |
| `net-cover-change` | What change remains after opposing flows cancel? | gains less losses for a class |

## Root factorization

```text
land-cover-transition-matrix
  := area by class at the first date
   x same class at both dates
   x source class and different destination
   x new class and former source
   x gains less losses for a class
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Net stability and spatial persistence | the same total at two dates | Examine off-diagonal transitions or a matched overlay. The margins alone do not identify stable locations. |

## Dependencies and stopping boundary

Landscape change distinguishes land cover from human use. A transition matrix needs matched spatial units and class definitions. Classification errors can also generate off-diagonal cells.

## Selection procedure

**Worked example** · An area loses 20 hectares of grass to woodland and gains 20 hectares of grass from fields.

Grass area is unchanged. Forty hectares changed into or out of grass if the patches are disjoint.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Two class totals | Retain gains, losses and persistence for the same spatial units. |

## Failure signs

Equal totals are interpreted as proof that every patch retained its cover.

## Cross-references

- [Landscape change and historical land use](landscape-change.md)
- [Stock, Flow, Accumulation, Balance, and Conservation](stock-flow-balance.md)
- [Raster grids and resampling](raster-resampling.md)

## Sources and provenance

- [Land Change Monitoring, Assessment, and Projection Science Products — U.S. Geological Survey](https://www.usgs.gov/data/land-change-monitoring-assessment-and-projection-science-products) · www.usgs.gov
- [Land Cover Trends — U.S. Geological Survey](https://www.usgs.gov/centers/western-geographic-science-center/science/land-cover-trends?page=3&qt-science_center_objects=9) · www.usgs.gov
- [An interagency perspective on improving consistency and transparency of land use and land cover mapping](https://pubs.usgs.gov/publication/cir1549/full) · pubs.usgs.gov

The example is synthetic. The choice of distinctions and their application are editorial.
