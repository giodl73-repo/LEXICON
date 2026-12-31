# Critical angle and total internal reflection

Status: candidate anchor entry

## Orientation

Light approaching a lower refractive index from a higher one can reach a critical incidence angle. At that angle the ideal transmitted ray runs along the interface. Beyond it there is no propagating transmitted ray into the second medium under the basic lossless model. Measure incidence from the normal.

**Why does a submerged view become mirrorlike at a shallow viewing angle?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `incident-medium` | Which material carries the incoming ray? | direction of travel |
| `index-step` | Does the refractive index decrease across the interface? | index ordering |
| `normal-angle` | How far is the ray from the perpendicular? | incidence convention |
| `critical-threshold` | When would refraction reach ninety degrees? | limiting angle |
| `internal-reflection` | Is there a propagating transmitted ray beyond the threshold? | reflection regime |

## Root factorization

```text
critical-angle
  := direction of travel
   x index ordering
   x incidence convention
   x limiting angle
   x reflection regime
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Strong reflection and total internal reflection | a bright reflected view | Check which medium the ray starts in and whether the incidence angle exceeds the critical value. |

## Dependencies and stopping boundary

A field can extend a short distance into the second medium. A nearby third material, absorption or a rough interface changes the simple model.

## Selection procedure

**Worked example** · A ray travels from glass of index 1.5 to air of index 1. The critical angle is about 42 degrees from the normal.

At 50 degrees expect total internal reflection in this model. A 50-degree ray going from air into glass does not meet the index condition.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Snell’s law diagram | Locate the limiting angle and prevent a reversal of the light path. |

## Failure signs

An observer measures from the surface instead of its normal and predicts the wrong regime.

## Cross-references

- [Geometric Object, Point, Curve, Path, Length, Shape, Angle, Coordinate System, Reference Frame, and Unit Circle](geometric-reference-structure.md)
- [Periodic and Wave Quantity](periodic-wave-quantity.md)
- [Surface reflectance and atmospheric correction](surface-reflectance.md)
- [Polarized reflections and a rotating camera filter](polarized-reflection.md)

## Sources and provenance

- [OpenStax, refraction and total internal reflection](https://openstax.org/books/university-physics-volume-3/pages/1-summary) · openstax.org
- [OpenStax, total internal reflection](https://openstax.org/books/university-physics-volume-3/pages/1-4-total-internal-reflection) · openstax.org

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
