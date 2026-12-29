# Vector features, raster cells and resolution

Vector data describe features using geometries such as points, lines and polygons, often with attributes for each feature. Raster data describe a grid in which cells hold values. Either can represent the same place while answering different questions about it.

## Map a lake

A polygon can preserve a surveyed shoreline and associate the lake with a name. A raster might store water depth or classify each cell as water or land. Counting water cells times cell area estimates surface area only under suitable area and classification assumptions.

## Change the grid

A narrow channel can disappear when cell width increases. A finer grid created by resampling an old raster can smooth its appearance without adding a new observation. For a categorical map, interpolating class numbers as though they were heights can generate meaningless values.

## Change one thing

A vector outline looks smooth at high zoom. Is its position necessarily more accurate?

Smoothness reflects representation. Compare the source observations, generalization and positional uncertainty against an independent reference.

## Follow the Tables

- [Cartographic scale and generalization](../../../../tables/entries/map-generalization.md) · `feature-selection`
- [Cartographic scale and generalization](../../../../tables/entries/map-generalization.md) · `map-scale`
- [Location, Region, Containment, Proximity, Route, and Network](../../../../tables/entries/spatial-operating-context.md) · `region`
- [Can the second raster be read with the original forest-class legend?](../../../../guides/atlas/audit-the-encoding.md#forest-tiles)
- [Is the orchard pixel suitable for the planned surface comparison?](../../../../guides/atlas/compare-earth-images.md#clear-pixel)

## Sources

- [QGIS documentation · A gentle introduction to GIS, raster data](https://docs.qgis.org/3.10/en/docs/gentle_gis_introduction/raster_data.html)
