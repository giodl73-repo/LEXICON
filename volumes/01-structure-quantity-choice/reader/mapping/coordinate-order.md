# EPSG:4326, latitude and longitude in GIS software

EPSG:4326 identifies a two-dimensional geographic coordinate reference system based on WGS 84. Its axes are geodetic latitude, then longitude, in degrees. It specifies no planar map projection. A program can project those data for display without changing the stored coordinates.

## What do X and Y mean?

There is no universal order across software interfaces. Many GIS tools use X for longitude and Y for latitude when handling geographic data. Some honor the axis order of the authority definition. A projected grid may use easting and northing in meters instead. Check the system, units and the interface contract before sending a pair.

## One place in two orders

A site at 51 degrees north, 2 degrees west has the pair (51, −2) in EPSG:4326 authority order. A GeoJSON position for that location under RFC 7946 starts with longitude, so its first two numbers are −2 and 51. Both orders pass ordinary range checks. Plot a known point to test an import.

## Change one thing

Would swapping every pair be a safe repair for a misplaced layer?

First inspect an actual record and the receiving format. Some software already converts the axis order. Swapping twice restores the error.

## Follow the Tables

- [Geometric Object, Point, Curve, Path, Length, Shape, Angle, Coordinate System, Reference Frame, and Unit Circle](../../../../tables/entries/geometric-reference-structure.md) · `coordinate-system`
- [Identity, Namespace, Naming, Classification, and Versioning](../../../../tables/entries/identity-naming-classification-versioning.md) · `identifier`
- [Position uncertainty and mapped displacement](../../../../tables/entries/map-position-uncertainty.md) · `position-reference`
- [Can two position readings establish a return to the starting point?](../../../../guides/atlas/choose-a-projection.md#track-loop)

## Sources

- [EPSG.io · EPSG definition of WGS 84, code 4326](https://epsg.io/4326)
- [PROJ · Axis order and reference systems](https://proj.org/en/stable/faq.html)
- [IETF · RFC 7946, sections 3.1.1 and 4](https://www.rfc-editor.org/info/rfc7946/)
