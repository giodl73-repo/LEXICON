# PostGIS geometry, geography and the units of distance

In PostGIS, ST_Distance on geometry measures a two-dimensional Cartesian distance using the coordinate system’s units. On geography the default uses a spheroidal geodesic calculation and reports meters. A pair of familiar longitude and latitude values can therefore give very different numerical results.

## Try two points

Geometry points stored in EPSG:4326 at longitude zero and longitude one on the equator differ by one degree. The planar result is 1. The corresponding geography distance is about 111,319 meters. At high latitude the same longitude gap spans much less ground.

## Choose the operation

For local engineering distances, transform known source coordinates into an appropriate projected reference system and check its scale and units. For distance along the Earth’s surface, the geography calculation may fit better. For walking distance around a river, neither straight separation measures the available path.

## Change one thing

A hospital is 500 meters away across a canal. Does the result prove a 500-meter walk?

A network route has to account for crossing points and access. The shortest geographic separation can cross an impassable barrier.

## Follow the Tables

- [Distance buffers and the shape of nearby space](../../../../tables/entries/distance-buffer.md) · `buffer-metric`
- [Geometric Object, Point, Curve, Path, Length, Shape, Angle, Coordinate System, Reference Frame, and Unit Circle](../../../../tables/entries/geometric-reference-structure.md) · `coordinate-system`
- [Location, Region, Containment, Proximity, Route, and Network](../../../../tables/entries/spatial-operating-context.md) · `proximity`
- [Does the school map identify a strip on both sides of the orchard fence?](../../../../guides/atlas/test-the-path.md#orchard-strip)

## Sources

- [PostGIS · ST_Distance](https://www.postgis.net/docs/ST_Distance.html)
- [EPSG.io · WGS 84 geographic coordinates](https://epsg.io/4326)
