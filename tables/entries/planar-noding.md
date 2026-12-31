# Noding a crossing in linework

Status: candidate anchor entry

## Orientation

Two segments can cross in their interiors without recording the intersection as an endpoint. Fully noded linework splits participating lines at intersections so they meet at endpoints. For a planar network, inspect validity, coordinate precision and adjacent inputs, node the combined lines and check the resulting segments. Preserve any needed attributes separately.

**Why does a spatial operation report a non-noded intersection?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `input-linework` | Which lines participate in the same planar operation? | combined geometry set |
| `interior-crossing` | Where do interiors meet without a node? | unrepresented intersection |
| `split-endpoint` | Was each incident segment split at the intersection? | shared endpoint condition |
| `precision-grid` | Which near coincidences change under rounding? | coordinate resolution policy |
| `network-interpretation` | Does the model intend travel through this point? | meaning of the junction |

## Root factorization

```text
planar-noding
  := combined geometry set
   x unrepresented intersection
   x shared endpoint condition
   x coordinate resolution policy
   x meaning of the junction
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Crossing and node | two paths meet on screen | Inspect endpoints in the resulting geometry on both incident paths. |

## Dependencies and stopping boundary

Noding can remove duplicate segments and change order. A road crossing at different elevations may have to stay disconnected in a route model.

## Selection procedure

**Worked example** · Two diagonal survey lines make an X. Each has just a start and end vertex.

For a flat line diagram, combine and node the lines. Verify four arms meet at the center. Retain the source-to-arm mapping for labels.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Geometry error message | Identify the geometry defect to test before choosing an operation. |

## Failure signs

An analyst joins every bridge to the road underneath after seeing a planar crossing.

## Cross-references

- [Network junctions and apparent crossings](network-junction.md)
- [Geometric Object, Point, Curve, Path, Length, Shape, Angle, Coordinate System, Reference Frame, and Unit Circle](geometric-reference-structure.md)
- [Position uncertainty and mapped displacement](map-position-uncertainty.md)
- [GeoJSON coordinates and shared TopoJSON arcs](shared-arc-topology.md)

## Sources and provenance

- [PostGIS, ST Node](https://postgis.net/docs/ST_Node.html) · postgis.net
- [LocationTech JTS, unary union](https://locationtech.github.io/jts/javadoc/org/locationtech/jts/operation/union/UnaryUnionOp.html) · locationtech.github.io

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
