# Axonometric drawing and parallel axes

Status: candidate anchor entry

## Orientation

An axonometric view shows several faces using parallel projection. Parallel edges in a common direction stay parallel. The scales along different axes can differ. A familiar three-dimensional appearance supplies no scale guarantee.

**Can distances be compared along two receding axes of an axonometric view?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `axonometric-axes` | Which directions represent the object's axes? | projected reference directions |
| `parallel-projection` | Where do parallel edges lead? | parallelism in the image |
| `axis-scale` | What length represents a unit along each axis? | scale by projected direction |
| `foreshortening` | How does the view change apparent length? | reduction along a chosen axis |
| `exploded-offset` | Has a component moved for clarity? | separation introduced by the illustrator |

## Root factorization

```text
axonometric-drawing
  := projected reference directions
   x parallelism in the image
   x scale by projected direction
   x reduction along a chosen axis
   x separation introduced by the illustrator
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Axonometric and perspective views | several faces appear at once | Follow a family of parallel edges and check for convergence. |

## Dependencies and stopping boundary

A model contains geometry. A view selects a projection. Even equal axis scales cannot recover a part moved apart for display.

## Selection procedure

**Worked example** · A diagram gives a meter as 8 mm on one axis and 6 mm on the other. Two drawn edges each measure 24 mm.

Report lengths of 3 m and 4 m using the separate scale keys.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Pictorial drawing | Ask which measurements the projection preserves. |

## Failure signs

Equal image lengths are read as equal object dimensions across unrelated axes.

## Cross-references

- [Drawing, model, and built realization](architectural-representation.md)
- [Geometric Object, Point, Curve, Path, Length, Shape, Angle, Coordinate System, Reference Frame, and Unit Circle](geometric-reference-structure.md)
- [Model, Representation, and Simulation](model-representation-simulation.md)
- [Architectural elevations and facade alignment](architectural-elevation.md)

## Sources and provenance

- [Axonometric projection, CUNY](https://openlab.citytech.cuny.edu/christo-arch1101-fall2022/files/2022/10/01_Axons.pdf#page=2) · openlab.citytech.cuny.edu
- [Architectural drawings in three dimensions, CUNY](https://openlab.citytech.cuny.edu/architecture-oer/course-by-week/lesson-4-introduction-to-architectural-drawings-plans-and-elevations/) · openlab.citytech.cuny.edu
- [Axonometric drawings of buildings, ArchDaily](https://www.archdaily.com/866964/20-beautiful-axonometric-drawings-of-iconic-buildings) · www.archdaily.com

The example is synthetic. The choice of distinctions and their application are editorial.
