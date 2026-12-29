# Raster grids and resampling

Status: candidate anchor entry

## Orientation

Resampling assigns values to locations on a new grid using a rule applied to the source grid. A nearest-neighbor rule copies a source value. Interpolation can combine neighboring values. A finer output grid alone supplies no new ground observations.

**What does a pixel represent after a map changes grids?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `source-grid-support` | Which patch contributed to the original value? | footprint of an input cell |
| `target-grid-alignment` | Where are the new cell centers? | origin, spacing and orientation |
| `resampling-kernel` | Which inputs determine the new value? | rule and contributing neighborhood |
| `categorical-raster-code` | Does an arithmetic combination have a class meaning? | class identity and permitted values |
| `effective-image-detail` | How much independent spatial detail remains? | original resolving power and processing history |

## Root factorization

```text
raster-resampling
  := footprint of an input cell
   x origin, spacing and orientation
   x rule and contributing neighborhood
   x class identity and permitted values
   x original resolving power and processing history
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Output cell size and observed spatial detail | a grid spacing expressed in meters | Trace the new cells back to source support before counting independent observations. |

## Dependencies and stopping boundary

Map generalization describes changes in representation with scale. Resampling assigns a value at each new grid location. Ground accuracy and thematic accuracy require separate checks.

## Selection procedure

**Worked example** · An editor resamples a 30 meter land-cover grid onto 10 meter cells. Forest and pasture have numeric class codes.

Select a rule that preserves class labels. Avoid interpreting a fractional average as a new class.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Image export settings | Connect the displayed grid to its source support and assignment rule. |

## Failure signs

Nine smaller display cells are counted as nine new field observations.

## Cross-references

- [Cartographic scale and generalization](map-generalization.md)
- [Geometric Object, Point, Curve, Path, Length, Shape, Angle, Coordinate System, Reference Frame, and Unit Circle](geometric-reference-structure.md)
- [Surface reflectance and atmospheric correction](surface-reflectance.md)

## Sources and provenance

- [Landsat Level-1 Processing Details — U.S. Geological Survey](https://www.usgs.gov/landsat-missions/landsat-level-1-processing-details) · www.usgs.gov
- [Landsat Glossary — U.S. Geological Survey](https://www.usgs.gov/landsat-missions/landsat-glossary) · www.usgs.gov

The example is synthetic. The choice of distinctions and their application are editorial.
