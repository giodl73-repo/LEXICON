# Map projection, datum and reference frame

A geodetic datum anchors a coordinate system to the Earth. It supplies the reference for locating a point, including how the reference ellipsoid relates to the Earth. A map projection is a mathematical rule for converting positions on a curved surface to a plane. It determines how a flat map distorts the world.

## Keep one and change the other

Plot the same set of longitude and latitude pairs on the same datum using two projections. Grid coordinates, shapes and apparent sizes may change. Now take coordinates measured on an older local datum. Treating the same numbers as WGS 84 can move a point on the ground even if the projection method stays fixed.

## Name the operation

If metadata is missing, establish the source coordinate reference system first. Assigning its label tells software what the existing numbers mean. Reprojecting calculates new coordinates. A change of datum can require a geographic transformation appropriate to the region and, in precise work, the date.

## Change one thing

Will a projection that preserves local angles also preserve the area of every field?

No. Check the property the projection preserves and the distortion over the region you need to measure.

## Follow the Tables

- [Geometric Object, Point, Curve, Path, Length, Shape, Angle, Coordinate System, Reference Frame, and Unit Circle](../../../../tables/entries/geometric-reference-structure.md) · `reference-frame`
- [Conformal maps and local angles](../../../../tables/entries/conformal-projection.md) · `projection-distortion`
- [Vertical datums and height reference surfaces](../../../../tables/entries/vertical-datum.md) · `height-reference-surface`
- [Can the map support a right angle at this junction?](../../../../guides/atlas/choose-a-projection.md#square-junction)
- [Does the second pier survey supply a comparable deck elevation?](../../../../guides/atlas/choose-a-reference-frame.md#pier-zero)

## Sources

- [NOAA · Technical use of geospatial data](https://www.ngs.noaa.gov/PUBS_LIB/Technical_Use_of_Geospatial_Data_2010_TM_NOS_01.pdf)
- [Esri · Projections and transformations](https://pro.arcgis.com/en/pro-app/3.1/tool-reference/data-management/an-overview-of-projections-and-transformations-toolset.htm)
