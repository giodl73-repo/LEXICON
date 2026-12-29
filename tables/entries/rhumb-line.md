# Rhumb lines and shortest paths on a globe

Status: candidate anchor entry

## Orientation

A rhumb line follows a constant bearing. On a normal Mercator projection it appears straight. On a sphere the shorter great-circle arc generally gives the shortest surface path between two distinct non-antipodal points. Some paths satisfy both descriptions.

**Does a straight line on a Mercator map show the shortest route?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `path-objective` | Which property defines the line? | constant bearing or minimum length |
| `projection-context` | On which map is it straight? | projection and orientation of the grid |
| `surface-model` | What geometry supplies distance? | spherical or other distance model |
| `great-circle-choice` | Which arc connects the endpoints? | shorter arc where uniquely defined |
| `path-coincidence` | Could both definitions pick the same track? | special alignment of the endpoints |

## Root factorization

```text
rhumb-line
  := constant bearing or minimum length
   x projection and orientation of the grid
   x spherical or other distance model
   x shorter arc where uniquely defined
   x special alignment of the endpoints
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Rhumb line and great circle | two endpoints are shared | Compare bearing behavior and surface length under the same model. |

## Dependencies and stopping boundary

A route on a map is a geometric proposal. Terrain, currents and travel constraints lie outside this ideal comparison.

## Selection procedure

**Worked example** · Two points on the equator are separated by a quarter turn. The shorter equatorial arc runs at constant bearing.

This is a case where both definitions select the same arc. Move the endpoints off the equator before generalizing.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Straight line on a map | Make the preserved property of the path explicit. |

## Failure signs

A ruler laid on any map is assumed to minimize travel distance.

## Cross-references

- [Geometric Object, Point, Curve, Path, Length, Shape, Angle, Coordinate System, Reference Frame, and Unit Circle](geometric-reference-structure.md)
- [Motion Measure](motion-measure.md)
- [Location, Region, Containment, Proximity, Route, and Network](spatial-operating-context.md)
- [Conformal maps and local angles](conformal-projection.md)

## Sources and provenance

- [Mercator projection, Esri](https://pro.arcgis.com/en/pro-app/3.5/help/mapping/properties/mercator.htm) · pro.arcgis.com
- [Guide to selecting map projections, USGS](https://pubs.usgs.gov/pp/1453/report.pdf#page=15) · pubs.usgs.gov
- [Map projections, Cal Poly Humboldt](https://gsp.humboldt.edu/olm/Activities/GSP_270/Lab_FunWithProjections/USGS%20Map%20Projections.pdf#page=2) · gsp.humboldt.edu

The example is synthetic. The choice of distinctions and their application are editorial.
