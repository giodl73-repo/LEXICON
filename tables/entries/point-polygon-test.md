# Points inside a polygon and points on the edge

Status: candidate anchor entry

## Orientation

For valid planar geometry, a point strictly in a polygon’s interior is within it. A point on its boundary is covered by the polygon but fails the strict point-within test. For a single point and a polygon, intersects includes the boundary too. Use the point layer as the selection target and test a known edge point.

**How do I select points inside a district without silently losing boundary points?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `point-target` | Which layer should the selection return? | candidate point layer |
| `polygon-region` | Which surface and holes define the district? | reference polygon |
| `containment-predicate` | Which spatial test implements the request? | interior or inclusive predicate |
| `boundary-result` | What happens to a point exactly on the ring? | edge inclusion |
| `multiple-cover` | How many polygons can claim one boundary point? | overlap or shared edge |

## Root factorization

```text
point-polygon-test
  := candidate point layer
   x reference polygon
   x interior or inclusive predicate
   x edge inclusion
   x overlap or shared edge
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Within and covered by | interior points qualify | Test a point exactly on the outer ring. Only the inclusive relation keeps it. |

## Dependencies and stopping boundary

A spatial predicate supplies matching pairs. Assigning one owner on a shared boundary needs a separate tie rule.

## Selection procedure

**Worked example** · A town needs all survey pins on or inside its park. A pin sits on the fence and another in a pond represented as a hole.

Select points intersecting the polygon. Verify the fence pin stays and the pond interior pin drops out. Use compatible coordinate systems.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| GIS command list | Translate the policy about borders into a discriminating test point. |

## Failure signs

An analyst excludes fence posts by choosing strict within for an inclusive inventory.

## Cross-references

- [Location, Region, Containment, Proximity, Route, and Network](spatial-operating-context.md)
- [Geographic hierarchies and nested areas](geographic-hierarchy.md)
- [Geometric Object, Point, Curve, Path, Length, Shape, Angle, Coordinate System, Reference Frame, and Unit Circle](geometric-reference-structure.md)
- [GeoJSON coordinates and shared TopoJSON arcs](shared-arc-topology.md)

## Sources and provenance

- [PostGIS, ST Contains](https://postgis.net/docs/ST_Contains.html) · postgis.net
- [QGIS, vector selection](https://docs.qgis.org/3.10/en/docs/user_manual/processing_algs/qgis/vectorselection.html) · docs.qgis.org

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
