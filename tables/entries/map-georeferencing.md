# Georeferencing and the choice of control points

Status: candidate anchor entry

## Orientation

Georeferencing relates positions in a source image to coordinates in a reference system. Control points link corresponding locations. Their distribution and stability matter. A close fit at the points used to adjust a map can coexist with large errors elsewhere.

**Which landmarks can anchor a scanned map to modern coordinates?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `map-tie` | Which feature is the same in both records? | correspondence of image and ground positions |
| `point-distribution` | Where do the anchors lie? | spread of reference points |
| `image-transform` | What change of coordinates is fitted? | mapping from image to ground |
| `control-residual` | What discrepancy remains at a fitted point? | separation after fitting |
| `independent-checkpoint` | What happens at a withheld location? | test outside the fitted set |

## Root factorization

```text
map-georeferencing
  := correspondence of image and ground positions
   x spread of reference points
   x mapping from image to ground
   x separation after fitting
   x test outside the fitted set
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Fit residual and check error | each compares a mapped point with a reference | Reserve a point outside the fit before reporting independent performance. |

## Dependencies and stopping boundary

Resampling controls how a new grid receives image values. Georeferencing controls where those values go. Either can affect the appearance of an overlay.

## Selection procedure

**Worked example** · A bridge used as a control aligns closely while a withheld corner of a courtyard misses by 20 m.

Record both results and inspect the distribution of anchors near the courtyard.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Overlay preview | Distinguish agreement by construction from a separate location check. |

## Failure signs

A small residual at the fitted points is reported as an error bound everywhere.

## Cross-references

- [Historical map and cartographic source](historical-map.md)
- [Raster grids and resampling](raster-resampling.md)
- [Geometric Object, Point, Curve, Path, Length, Shape, Angle, Coordinate System, Reference Frame, and Unit Circle](geometric-reference-structure.md)
- [Position uncertainty and mapped displacement](map-position-uncertainty.md)

## Sources and provenance

- [Overview of georeferencing, Esri](https://pro.arcgis.com/en/pro-app/3.4/help/data/imagery/overview-of-georeferencing.htm) · pro.arcgis.com
- [Georeferencing guide, Smith College](https://www.science.smith.edu/wp-content/uploads/sites/87/2015/03/Georeferencing-Guide.pdf#page=1) · www.science.smith.edu
- [Georeferencing a historical map, Michigan Tech](https://libguides.lib.mtu.edu/georeferencing-historical-maps) · libguides.lib.mtu.edu

The example is synthetic. The choice of distinctions and their application are editorial.
