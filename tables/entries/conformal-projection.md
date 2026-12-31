# Conformal maps and local angles

Status: candidate anchor entry

## Orientation

A conformal projection preserves angles between intersecting directions at regular points. Its local scale can vary across the map. An extended outline may therefore change shape even when very small figures retain their proportions.

**What does it mean for a map projection to preserve angles locally?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `angle-invariant` | Which angle is under comparison? | directions meeting at one point |
| `local-scale` | Does magnification differ with direction here? | local scale at the point |
| `regular-point` | Is the projection defined and regular here? | domain of the angle claim |
| `finite-extent` | How far does the figure extend? | region over which scale can vary |
| `projection-distortion` | Which properties are still free to change? | distance and area effects away from the point |

## Root factorization

```text
conformal-projection
  := directions meeting at one point
   x local scale at the point
   x domain of the angle claim
   x region over which scale can vary
   x distance and area effects away from the point
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Local angle and regional shape | both describe geometry | Compare the directions at a crossing separately from the outline of a country. |

## Dependencies and stopping boundary

An angle belongs to two specified directions. A whole-region outline compares many positions. A conformal label cannot guarantee constant distance scale.

## Selection procedure

**Worked example** · A mapped street crossing remains square while two equally sized distant parks have very different areas.

Check the angle at the crossing and the scale at each park separately.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Projection name | Limit the promise of conformity to the relevant local geometry. |

## Failure signs

Correct local directions are taken to prove equal regional areas.

## Cross-references

- [Geometric Object, Point, Curve, Path, Length, Shape, Angle, Coordinate System, Reference Frame, and Unit Circle](geometric-reference-structure.md)
- [Cartographic scale and generalization](map-generalization.md)
- [Visual composition and viewpoint](visual-viewpoint.md)
- [Equal-area maps and relative size](equal-area-projection.md)

## Sources and provenance

- [Guide to selecting map projections, USGS](https://pubs.usgs.gov/pp/1453/report.pdf#page=15) · pubs.usgs.gov
- [Mercator projection, Esri](https://pro.arcgis.com/en/pro-app/3.5/help/mapping/properties/mercator.htm) · pro.arcgis.com
- [Supported map projections—ArcGIS Pro, Documentation](https://pro.arcgis.com/en/pro-app/3.5/help/mapping/properties/list-of-supported-map-projections.htm) · pro.arcgis.com

The example is synthetic. The choice of distinctions and their application are editorial.
