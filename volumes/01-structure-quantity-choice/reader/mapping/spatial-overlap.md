# Intersect and overlap in ArcGIS

Two geometries intersect if they have any point in common. Overlap is a narrower relationship. For two polygons, their common part must have area, and each polygon must also have some area outside the other. In an ArcGIS Server query, choose the predicate for the features you want returned.

## Slide two squares

Place equal squares side by side with one shared edge. They intersect at that edge and touch, but they have no shared area. Move one halfway across the other. A strip now belongs to both and each still has an exclusive part. Both tests succeed.

## Test containment

A small field lying wholly inside a county has positive area in common with it. That common area is the entire field, so the pair intersects without overlapping in this technical sense. Equal polygons also fail the overlap test. An overlay tool that constructs a new geometry is a separate operation.

## Change one thing

Would using overlap find every field affected by a flood polygon?

It could omit fully covered fields. Start with intersection and decide separately whether contact only along an edge counts as affected.

## Follow the Tables

- [Location, Region, Containment, Proximity, Route, and Network](../../../../tables/entries/spatial-operating-context.md) · `containment`
- [Geometric Measure](../../../../tables/entries/geometric-measure.md) · `area`
- [Geographic hierarchies and nested areas](../../../../tables/entries/geographic-hierarchy.md) · `straddling-unit`
- [Can the second raster be read with the original forest-class legend?](../../../../guides/atlas/audit-the-encoding.md#forest-tiles)

## Sources

- [Esri · Spatial relationships in GeoAnalytics Server](https://pro.arcgis.com/en/pro-app/3.2/tool-reference/big-data-analytics/spatial-relationships-with-big-data.htm)
- [Esri · GeoServices REST specification, spatial relations](https://www.esri.com/~/media/files/pdfs/library/whitepapers/pdfs/geoservices-rest-spec.pdf)
