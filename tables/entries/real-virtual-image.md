# Real and virtual images in a thin lens

Status: candidate anchor entry

## Orientation

A real image forms where transmitted rays converge. A virtual image lies where backward extensions of those rays appear to meet. In the thin converging lens model, a real object beyond the focal distance can form a real image on the far side. Inside that distance it gives a virtual upright image.

**Why can I see a picture through a magnifier that I cannot catch on a screen?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `lens-sign` | Does the lens converge or diverge parallel rays? | optical power sign |
| `object-position` | Where is the object relative to the focal point? | object distance |
| `ray-intersection` | Do rays meet or do only their backward extensions meet? | image construction |
| `screen-test` | Can a screen at the image location intercept the focused rays? | projectability |
| `image-orientation` | How is the image oriented relative to the object? | upright or inverted appearance |

## Root factorization

```text
real-virtual-image
  := optical power sign
   x object distance
   x image construction
   x projectability
   x upright or inverted appearance
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Real and virtual image | an observer can see a sharp image | Trace the actual light after the lens and locate where rays from a single object point meet. |

## Dependencies and stopping boundary

A screen search must include the predicted position. A second lens can form a real image of a virtual one.

## Selection procedure

**Worked example** · A converging lens has a focal length of ten centimeters. A small object stands twenty centimeters away.

In the ideal model a screen twenty centimeters beyond the lens receives an inverted image. Move the object to five centimeters and use the lens as a magnifier instead.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Ray diagram | Tie apparent location to a test with a physical screen. |

## Failure signs

A student calls an image virtual because the screen was placed at the wrong distance.

## Cross-references

- [Depth of field and acceptable sharpness](depth-of-field.md)
- [Geometric Object, Point, Curve, Path, Length, Shape, Angle, Coordinate System, Reference Frame, and Unit Circle](geometric-reference-structure.md)
- [Position uncertainty and mapped displacement](map-position-uncertainty.md)
- [Diffraction and resolving two points](diffraction-resolution.md)

## Sources and provenance

- [OpenStax, thin lenses](https://openstax.org/books/university-physics-volume-3/pages/2-4-thin-lenses) · openstax.org
- [Physics Classroom, lenses](https://www.physicsclassroom.com/getattachment/Teacher-Toolkits/Lenses/Lenses-PDF-Version/LensesNEW.pdf?ext=.pdf&lang=en-US) · www.physicsclassroom.com

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
