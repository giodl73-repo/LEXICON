# Setting a CRS and reprojecting a layer in QGIS

Assigning a coordinate reference system tells QGIS how to interpret existing numbers. Reprojecting computes coordinates for another system. Changing the project CRS changes the map view and can transform layers on the fly without rewriting the source files.

## Diagnose a misplaced layer

A file contains pairs like −3 and 52 and has lost its metadata. These numbers could be degrees. Confirm the source, units and axis order with the provider and a known point before assigning a CRS. If confirmed as WGS 84 longitude and latitude, assign the source accordingly. Export to the target CRS when another program requires transformed coordinates.

## Check what the basemap proves

EPSG:3857 is Web Mercator, widely used for tiled web maps. Its meter units do not make it a uniformly accurate measure of ground distance or area. An overlay that looks right at one zoom is a useful diagnostic. Check several independent points and use a suitable measurement method.

## Change one thing

A layer already appears in the right place on a Web Mercator basemap. Must the original file use EPSG:3857?

The project may be transforming a geographic layer for display. Read the source layer properties before deciding whether an export is necessary.

## Follow the Tables

- [Geometric Object, Point, Curve, Path, Length, Shape, Angle, Coordinate System, Reference Frame, and Unit Circle](../../../../tables/entries/geometric-reference-structure.md) · `reference-frame`
- [Georeferencing and the choice of control points](../../../../tables/entries/map-georeferencing.md) · `independent-checkpoint`
- [Position uncertainty and mapped displacement](../../../../tables/entries/map-position-uncertainty.md) · `position-reference`
- [Does the overlay pass the twelve-meter independent corner check?](../../../../guides/atlas/check-the-overlay.md#abbey-corner)

## Sources

- [QGIS documentation · Working with projections](https://docs.qgis.org/3.10/en/docs/user_manual/working_with_projections/working_with_projections.html?highlight=reproject)
- [Esri · Mercator and Web Mercator](https://pro.arcgis.com/en/pro-app/3.6/help/mapping/properties/mercator.htm)
- [PROJ · Coordinate systems and axis order](https://proj.org/en/stable/faq.html)
