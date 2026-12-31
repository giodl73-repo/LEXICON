# Polygon centroids in R for non-contiguous shapes

For disjoint pieces in one MULTIPOLYGON feature, choose between one centroid for the whole feature and a centroid per part. In R, load sf and use valid polygons in a suitable local projected coordinate system. For a projected sf object called islands, begin with `g <- st_geometry(islands)`.

## Compute both answers

Use `st_centroid(g)` for one point per input feature. Each piece contributes by area. For separate points use `st_centroid(st_cast(g, "POLYGON"))`. Splitting expands the number of geometries. Keep a parent identifier on the features if you need to join the results back. If the pieces already occupy separate rows, group and union them by parent first for a combined centroid.

## Check two islands

Take two pieces of area 1 and 3 with center coordinates (0, 0) and (8, 0). Their combined centroid is (6, 0). It could be in the water. For a label that must land on the feature, try `st_point_on_surface(g)`.

## Change one thing

Would the arithmetic mean of the two centers give the same result?

The unweighted mean gives (4, 0). That answers a question about two equally weighted locations, regardless of the sizes of the islands.

## Follow the Tables

- [Geometric Measure](../../../../tables/entries/geometric-measure.md) · `area`
- [Geometric Object, Point, Curve, Path, Length, Shape, Angle, Coordinate System, Reference Frame, and Unit Circle](../../../../tables/entries/geometric-reference-structure.md) · `coordinate-system`
- [Location, Region, Containment, Proximity, Route, and Network](../../../../tables/entries/spatial-operating-context.md) · `containment`
- [Can the second raster be read with the original forest-class legend?](../../../../guides/atlas/audit-the-encoding.md#forest-tiles)

## Sources

- [R sf · Centroids and points on surfaces](https://r-spatial.github.io/sf/reference/geos_unary.html)
- [R sf · Splitting geometries with st_cast](https://r-spatial.github.io/sf/reference/st_cast.html)
- [PostGIS · Area weighting in polygon centroids](https://postgis.net/docs/ST_Centroid.html)
