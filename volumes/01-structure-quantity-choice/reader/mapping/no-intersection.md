# PostGIS selections with NOT EXISTS and ST_Intersects

To select each feature from A that intersects none of B, reject A as soon as one intersecting B exists. In PostGIS, use a correlated NOT EXISTS subquery with ST_Intersects. First put valid geometries in a shared coordinate reference system and decide how to handle missing geometry.

## Try the query

`SELECT a.* FROM parcels AS a WHERE a.geom IS NOT NULL AND NOT EXISTS (SELECT 1 FROM reserves AS b WHERE b.geom IS NOT NULL AND ST_Intersects(a.geom, b.geom))`

This returns one row per qualifying parcel. Here null reserve geometries are ignored. If a missing boundary means unknown coverage, flag that separately. A spatial index on the reserve geometry can help find possible matches.

## Test the tempting alternative

A parcel touches reserve 1 and is far from reserve 2. A join on NOT ST_Intersects finds the disjoint pair with reserve 2 and wrongly admits the parcel. NOT EXISTS checks for the absence of any intersecting pair. A shared boundary point counts as an intersection.

## Change one thing

What if the reserves table has no rows?

Every parcel with a non-null geometry qualifies under this rule. An inner join would have returned no rows at all.

## Follow the Tables

- [Location, Region, Containment, Proximity, Route, and Network](../../../../tables/entries/spatial-operating-context.md) · `containment`
- [Mathematical Set, Collection, Membership, Relation, Function, and Structure](../../../../tables/entries/mathematical-set-collection-membership-relation-function-structure.md) · `set-membership`
- [Information, Data, Record, Schema, Signal, and Noise](../../../../tables/entries/information-data-signal-noise.md) · `record`
- [Does the school map identify a strip on both sides of the orchard fence?](../../../../guides/atlas/test-the-path.md#orchard-strip)

## Sources

- [PostGIS · ST_Intersects](https://postgis.net/docs/ST_Intersects.html)
- [PostgreSQL · EXISTS and subqueries](https://www.postgresql.org/docs/current/functions-subquery.html)
- [Introduction to PostGIS · Spatial relationships](https://postgis.net/workshops/postgis-intro/spatial_relationships.html)
