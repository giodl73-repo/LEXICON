# GeoJSON coordinates and shared TopoJSON arcs

Status: candidate anchor entry

## Orientation

GeoJSON rings carry coordinates. TopoJSON line and polygon geometries can refer to shared sequences called arcs. Build topology across the features together, split paths at junctions and reuse the arc reference in each ring, reversing direction where needed. Validate the reconstructed geometry and any precision change.

**How do I turn two matching polygon borders into one shared edge?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `source-ring` | Which coordinate path belongs to each source polygon? | ordered ring positions |
| `arc-junction` | Where does a shared path begin or end? | split at a topology junction |
| `arc-reference` | Do both shapes cite the same stored sequence? | shared arc identity |
| `arc-direction` | Which way does this ring follow the arc? | forward or reversed traversal |
| `roundtrip-shape` | What survives conversion back to coordinates? | reconstructed boundary |

## Root factorization

```text
shared-arc-topology
  := ordered ring positions
   x split at a topology junction
   x shared arc identity
   x forward or reversed traversal
   x reconstructed boundary
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Coincident and shared borders | the same line on a map | Inspect whether editing one stored arc can affect both rings or each has its own copy. |

## Dependencies and stopping boundary

A converter cannot decide whether a small gap represents a survey error. Set a precision policy before snapping coordinates.

## Selection procedure

**Worked example** · Two districts meet along a river. Each source ring lists the bend in opposite order.

Build a single common arc. If its index is zero, a reversed reference uses minus one in TopoJSON. Decode both rings and check their bend and closure.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| File format description | Give a shared-edge test for a conversion that looks right on screen. |

## Failure signs

Renaming the file extension leaves two independent coordinate lists.

## Cross-references

- [Cartographic scale and generalization](map-generalization.md)
- [Metadata crosswalks and loss of meaning](metadata-crosswalk.md)
- [Geometric Object, Point, Curve, Path, Length, Shape, Angle, Coordinate System, Reference Frame, and Unit Circle](geometric-reference-structure.md)
- [Noding a crossing in linework](planar-noding.md)

## Sources and provenance

- [RFC 7946, GeoJSON format](https://www.rfc-editor.org/rfc/rfc7946.html) · www.rfc-editor.org
- [TopoJSON specification](https://github.com/topojson/topojson-specification/blob/master/README.md) · github.com

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
