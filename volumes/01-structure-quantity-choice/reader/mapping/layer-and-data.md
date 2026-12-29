# A map layer and its spatial dataset

A spatial dataset stores geographic features and their attributes. A feature class, for example, can contain the locations and opening dates of wells. In a typical desktop GIS a map layer references data and specifies what to show, how to symbolize it and how to label it.

## Draw twice from one source

Add the same shapefile to a map twice. Draw all wells as pale circles in the first layer. Filter the second layer to wells opened this year and draw them as blue squares. One well may appear in both. Counting symbols across the layers would count some wells twice.

## Follow the edit

Changing blue squares to red diamonds changes presentation. Editing the stored opening date may change which wells pass the filter in every map that reads that dataset. Exporting selected features to a new dataset can create a separate copy that will no longer follow such edits.

## Change one thing

A layer vanishes when you zoom out. Did the features get deleted?

Check the layer’s visible scale range, filters and source connection before drawing any conclusion about the stored features.

## Follow the Tables

- [Cartographic scale and generalization](../../../../tables/entries/map-generalization.md) · `feature-selection`
- [Identity, Namespace, Naming, Classification, and Versioning](../../../../tables/entries/identity-naming-classification-versioning.md) · `entity-identity`
- [Position uncertainty and mapped displacement](../../../../tables/entries/map-position-uncertainty.md) · `symbol-offset`
- [Did the inlet disappear between the two coastal surveys?](../../../../guides/atlas/compare-changing-boundaries.md#vanishing-inlet)

## Sources

- [Esri · Feature layers and their data sources](https://pro.arcgis.com/en/pro-app/3.6/help/mapping/layer-properties/feature-layers.htm)
