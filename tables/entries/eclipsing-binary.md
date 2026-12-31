# Eclipsing binary stars and orbital cycles

Status: candidate anchor entry

## Orientation

In an eclipsing binary, one star passes in front of the other along the observer's line of sight. The two conjunctions can yield unequal minima. Timing successive dips without identifying which star is obscured can give the wrong recurrence interval.

**When do two brightness minima belong to one binary orbit?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `orbital-inclination` | Does the viewing geometry permit eclipses? | orientation of the orbital plane |
| `primary-minimum` | Which minimum defines the primary event by convention? | deeper light loss in a cycle |
| `secondary-minimum` | Which dip belongs to the other conjunction? | other eclipse in the same cycle |
| `orbital-recurrence` | Which pair of events spans a full cycle? | return to the same configuration |
| `binary-velocity-curve` | What independent evidence constrains the orbit? | radial motion across orbital phase |

## Root factorization

```text
eclipsing-binary
  := orientation of the orbital plane
   x deeper light loss in a cycle
   x other eclipse in the same cycle
   x return to the same configuration
   x radial motion across orbital phase
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Time between minima and orbital period | a repeating light loss | Identify successive events of the same type. The intervening eclipse can mark the other conjunction. |

## Dependencies and stopping boundary

Periodic motion supplies the concept of a cycle. This question identifies the physical configuration that must recur. Mass and radius estimates require further measurements and modeling.

## Selection procedure

**Worked example** · A light curve alternates deep and shallow dips at two-day spacings. A deep dip recurs every four days.

Fold the data at both two and four days. Inspect whether alternating depths combine physically distinct events.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Minimum-to-minimum timing | Count a full return of the stellar configuration. |

## Failure signs

The two minima in every orbit are counted as two separate orbits.

## Cross-references

- [Periodic and Wave Quantity](periodic-wave-quantity.md)
- [Geometric Object, Point, Curve, Path, Length, Shape, Angle, Coordinate System, Reference Frame, and Unit Circle](geometric-reference-structure.md)
- [Transit photometry and candidate signals](transit-photometry.md)

## Sources and provenance

- [Measuring Stellar Masses - Astronomy 2e — OpenStax](https://openstax.org/books/astronomy-2e/pages/18-2-measuring-stellar-masses) · openstax.org
- [Diameters of Stars - Astronomy 2e — OpenStax](https://openstax.org/books/astronomy-2e/pages/18-3-diameters-of-stars) · openstax.org
- [Multiple Star Systems - NASA Science](https://science.nasa.gov/universe/stars/multiple-star-systems/) · science.nasa.gov

The example is synthetic. The choice of distinctions and their application are editorial.
