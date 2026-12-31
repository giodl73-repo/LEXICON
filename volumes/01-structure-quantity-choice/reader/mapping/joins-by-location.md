# A GIS attribute join and a spatial join

An attribute join matches records using field values such as district codes. A spatial join uses a relation between geometries, such as intersection or containment. A correct join also specifies how many matches are allowed and what to do with missing or multiple matches.

## Count the schools

To attach a district name to a school with a trusted district identifier, join on that field. To ask where the building is physically located, compare its point with district polygons. An administrative assignment can disagree with location without either layer being wrong.

## Inspect boundary cases

A point on a shared boundary can intersect two polygons and fall strictly inside neither. A one-to-many output can repeat the school. A summary can hide the ambiguity. Compare the number of distinct school IDs before and after, and inspect unmatched and multiple matches before counting.

## Change one thing

Two districts have the same name. Will a spatial join automatically recover the enrollment district?

It may settle location. Enrollment is an administrative relationship. A stable code and the relevant assignment record are stronger evidence for that question.

## Follow the Tables

- [Location, Region, Containment, Proximity, Route, and Network](../../../../tables/entries/spatial-operating-context.md) · `containment`
- [Location, Region, Containment, Proximity, Route, and Network](../../../../tables/entries/spatial-operating-context.md) · `proximity`
- [Geographic hierarchies and nested areas](../../../../tables/entries/geographic-hierarchy.md) · `straddling-unit`

## Sources

- [QGIS documentation · Join attributes by field or location](https://docs.qgis.org/testing/en/docs/user_manual/processing_algs/qgis/vectorgeneral)
- [QGIS documentation · Location predicates and summaries](https://docs.qgis.org/3.10/en/docs/user_manual/processing_algs/qgis/vectorgeneral.html)
