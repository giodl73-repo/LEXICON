# A distance test for nearby features in PostGIS

For a list of pairs within a specified distance, use ST_DWithin in the join condition. This predicate can use a spatial index to narrow the search. Use ST_Distance when you also need a numerical distance to display or sort. The measured units depend on the inputs.

## Ask for pairs

Suppose schools and stops have valid point geometries in the same local projected system measured in meters. Try `SELECT s.id, t.id FROM schools AS s JOIN stops AS t ON ST_DWithin(s.geom, t.geom, 400)`. A school with three nearby stops contributes three rows. A school with none contributes none.

## Ask about access

If the question is how many schools have a stop nearby, count distinct school identifiers or use EXISTS. If it is how many pupils can walk to one within 400 meters, the geometry test alone is insufficient. The short line to a stop could cross a river.

## Change one thing

Would the number 400 carry the same meaning for geometry stored as longitude and latitude in degrees?

Those geometry coordinates use angular units. Use a suitable metric projection or an appropriate geography calculation for a distance in meters.

## Follow the Tables

- [Distance buffers and the shape of nearby space](../../../../tables/entries/distance-buffer.md) · `buffer-metric`
- [Distance buffers and the shape of nearby space](../../../../tables/entries/distance-buffer.md) · `buffer-radius`
- [Location, Region, Containment, Proximity, Route, and Network](../../../../tables/entries/spatial-operating-context.md) · `proximity`
- [Does the school map identify a strip on both sides of the orchard fence?](../../../../guides/atlas/test-the-path.md#orchard-strip)

## Sources

- [PostGIS · ST_DWithin](https://postgis.net/docs/ST_DWithin.html)
- [PostGIS · Radius queries](https://postgis.net/documentation/tips/st-dwithin/)
- [PostGIS · ST_Distance](https://www.postgis.net/docs/ST_Distance.html)
