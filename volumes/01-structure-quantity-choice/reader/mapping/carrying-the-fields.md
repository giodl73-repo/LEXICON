# File geodatabase, personal geodatabase or shapefile

Choose a file geodatabase (.gdb) for an ArcGIS Pro working collection that needs long field names, null values or multiple feature classes. A personal geodatabase (.mdb) is a legacy Access-based choice that requires conversion for native editing in Pro. A shapefile is useful for simple exchange when the receiver accepts its field and geometry limits.

## Make a deliberately difficult row

Try two long attribute names sharing their first ten characters, an unknown count and a time of day. A shapefile’s field names are limited to ten characters and its attribute storage cannot carry database nulls or a time component in a date field faithfully. Inspect exported field names and missing values after reopening.

## Send the whole dataset

A file geodatabase is a directory. A shapefile has companion files for its index, attributes and other information. Package the complete closed dataset, then open a copy in the receiving application. Agree on a field dictionary if the exchange format loses information.

## Change one thing

The map looks unchanged after export but an unknown count now reads zero. Is the exchange faithful?

No. The shapes can survive while the values used in an average change. Retain the richer source and document or change the missing-value encoding.

## Follow the Tables

- [Primary keys, foreign keys and referential integrity](../../../../tables/entries/relational-key.md) · `key-multiplicity`
- [Primary keys, foreign keys and referential integrity](../../../../tables/entries/relational-key.md) · `null-reference`
- [GeoJSON coordinates and shared TopoJSON arcs](../../../../tables/entries/shared-arc-topology.md) · `roundtrip-shape`
- [Access copy and preservation surrogate](../../../../tables/entries/preservation-surrogate.md) · `significant-property`
- [Did the migration keep the two permitted orders for buyer 42?](../../../../guides/atlas/reconcile-the-rows.md#shared-buyer)

## Sources

- [Esri · Shapefile output and attribute limits](https://pro.arcgis.com/en/pro-app/2.6/tool-reference/appendices/geoprocessing-considerations-for-shapefile-output.htm)
- [Esri · Converting a personal geodatabase](https://doc.esri.com/en/arcgis-pro/latest/help/data/geodatabases/overview/convert-a-personal-geodatabase.html)
- [Esri · Working with .mdb data in ArcGIS Pro](https://support.esri.com/en-us/knowledge-base/how-to-add-data-from-personal-geodatabases-mdb-for-use--000031398)
