# Generating points inside polygons in QGIS

In the QGIS Processing Toolbox, open Random points in polygons. Choose the polygon layer and set the number of points for each feature. Include the polygon attributes, choose an output and run the tool. To repeat a sample on the same setup, record the seed, layer and settings.

## Count by polygon

For two adjacent districts, request five points per feature with no minimum spacing. Check for ten outputs, group by district ID and verify that each point lies inside its assigned polygon. A point falling in a hole would fail that check. Preserve the input layer used for the sample.

## Spacing and density

A minimum distance can make the requested count impossible. Check the missed-point report. Use a suitable projected coordinate system for a spacing requirement in meters. Equal counts give small districts a higher density. For roughly equal density choose counts in proportion to area.

## Change one thing

One district is four times the area of its neighbor. Does giving both five points provide the same density?

No. The larger district has one quarter the number of points per unit area. Twenty there and five in its neighbor would give equal nominal densities.

## Follow the Tables

- [Points inside a polygon and points on the edge](../../../../tables/entries/point-polygon-test.md) · `polygon-region`
- [Points inside a polygon and points on the edge](../../../../tables/entries/point-polygon-test.md) · `containment-predicate`
- [Points inside a polygon and points on the edge](../../../../tables/entries/point-polygon-test.md) · `boundary-result`
- [Does the park selection include pins on the fence?](../../../../guides/atlas/try-the-map-exception.md#park-fence)

## Sources

- [QGIS 3.40 · Random points in polygons](https://docs.qgis.org/3.40/en/docs/user_manual/processing_algs/qgis/vectorcreation.html#random-points-in-polygons)
- [PostGIS, ST Contains](https://postgis.net/docs/ST_Contains.html)
