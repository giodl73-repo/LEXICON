# A shapefile, a feature class and the missing attributes

A feature class is a collection of features with a common geometry type and attribute structure. A shapefile is one way to store simple features. Its singular name hides a set of files that work together. A geodatabase can store feature classes with capabilities beyond that format.

## What to send

The .shp carries geometry, .shx indexes it and .dbf carries attributes. Keep their shared base name and record order intact. A .prj sidecar can describe the coordinate system. Package the associated files together. Sending only the .shp can leave the recipient without essential information.

## What an export can lose

A shapefile’s attribute field names are limited to ten characters. Two longer names sharing a prefix may be shortened or changed. Null handling, field types and character encoding also deserve checks. Open a copy of the export and compare key values and record counts with the source.

## Change one thing

Renaming just the attribute file separates it from the others. Can a correct-looking outline establish that the table is intact?

The outline concerns geometry. Check the association with the correct attribute records using stable identifiers and known features.

## Follow the Tables

- [Collection Identity, Membership, Arrangement, and Completeness](../../../../tables/entries/collection-identity-membership-arrangement-completeness.md) · `collection-completeness`
- [Information, Data, Record, Schema, Signal, and Noise](../../../../tables/entries/information-data-signal-noise.md) · `schema`
- [Identity, Namespace, Naming, Classification, and Versioning](../../../../tables/entries/identity-naming-classification-versioning.md) · `identifier`

## Sources

- [Esri · Geoprocessing considerations for shapefile output](https://pro.arcgis.com/en/pro-app/2.9/tool-reference/appendices/geoprocessing-considerations-for-shapefile-output.htm)
- [Esri · Feature layers](https://pro.arcgis.com/en/pro-app/3.6/help/mapping/layer-properties/feature-layers.htm)
