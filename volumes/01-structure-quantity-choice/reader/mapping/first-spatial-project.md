# Learning to handle spatial data in R

Start with Geocomputation with R, especially the chapter on geographic data. It introduces the sf package for vector features and shows how geometry and ordinary attributes coexist. A useful first project is to read a small layer, identify its coordinate system and map one attribute.

## Inspect before transforming

After installing sf, load it with `library(sf)`. Try `x <- st_read(system.file("shape/nc.shp", package = "sf"))` to read the example counties. Inspect `names(x)` and `st_crs(x)`. Plot `st_geometry(x)` and compare the number of rows with the features you expect.

## A second representation

Try `y <- st_transform(x, 4326)`. Compare coordinates for the same feature, the feature count and its name. A transformation uses the original coordinate reference system to express locations in another one. A new label alone would leave the original coordinate numbers in place.

## Change one thing

An imported layer has no known source coordinate system. Is assigning 4326 a way to discover it?

No. Look for the source metadata and known control locations. Assign the original system only when justified, then transform if the task requires it.

## Follow the Tables

- [Location, Region, Containment, Proximity, Route, and Network](../../../../tables/entries/spatial-operating-context.md) · `location`
- [GeoJSON coordinates and shared TopoJSON arcs](../../../../tables/entries/shared-arc-topology.md) · `roundtrip-shape`
- [Primary keys, foreign keys and referential integrity](../../../../tables/entries/relational-key.md) · `row-identifier`
- [Primary keys, foreign keys and referential integrity](../../../../tables/entries/relational-key.md) · `key-multiplicity`
- [Did the migration keep the two permitted orders for buyer 42?](../../../../guides/atlas/reconcile-the-rows.md#shared-buyer)

## Sources

- [Geocomputation with R · Geographic data](https://r.geocompx.org/spatial-class.html)
- [sf · Reading a layer with st_read](https://r-spatial.github.io/sf/reference/st_read.html)
- [sf · Transforming coordinates](https://r-spatial.github.io/sf/reference/st_transform.html)
