# Cartographic scale and generalization

Status: candidate anchor entry

## Orientation

Cartographic generalization selects and reshapes features so a map remains legible at a chosen scale. Reducing the display scale can remove bends, group buildings or displace symbols even when the terrain stays the same.

**Which features disappear or change with scale?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `map-scale` | What does a measured length on the map represent? | map distance and corresponding ground distance |
| `feature-selection` | Which features qualify for display? | purpose and inclusion threshold |
| `line-simplification` | Which details of the geometry are removed? | vertices, tolerances and preserved properties |
| `symbol-displacement` | Which symbols have moved to avoid overlap? | graphic offset and legibility constraint |
| `cartographic-aggregation` | When does a set of objects become one mapped area? | grouped features and new representation |

## Root factorization

```text
map-generalization
  := map distance and corresponding ground distance
   x purpose and inclusion threshold
   x vertices, tolerances and preserved properties
   x graphic offset and legibility constraint
   x grouped features and new representation
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Vanished symbol and vanished feature | different maps of the same place | Compare compilation rules and scale before inferring physical change. |

## Dependencies and stopping boundary

Geometry and representation supply scale and models. This entry asks which mapmaking choices limit a geographic comparison.

## Selection procedure

**Worked example** · A village lane appears at 1 to 5,000 and disappears at 1 to 100,000. A road inspector's record still lists it in the later year.

Compare equivalent map series and the stated feature threshold. Enlarging the smaller-scale image cannot restore omitted geometry.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Paired maps | Recover what cartographic selection and simplification can remove. |

## Failure signs

Enlargement is expected to reveal details the source map omitted.

## Cross-references

- [Geometric Object, Point, Curve, Path, Length, Shape, Angle, Coordinate System, Reference Frame, and Unit Circle](geometric-reference-structure.md)
- [Model, Representation, and Simulation](model-representation-simulation.md)

## Sources and provenance

- [Generalization · U.S. Geological Survey](https://www.usgs.gov/centers/cegis/science/generalization) · usgs.gov
- [Multiscale representation · U.S. Geological Survey](https://www.usgs.gov/centers/cegis/science/multiscale-representation) · usgs.gov

The example is synthetic. The comparison is an editorial application of the cited material.
