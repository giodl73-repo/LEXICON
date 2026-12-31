# Eclipse path and local circumstances

Status: candidate anchor entry

## Orientation

A solar eclipse has a moving shadow footprint. An observer in the outer shadow can see a partial eclipse while a narrower path receives the central phase. Position, time and the relative apparent sizes determine the local sequence.

**Which phase of an eclipse reaches a particular observer?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `eclipse-alignment` | When do the apparent disks overlap? | Sun, Moon and observer geometry |
| `penumbral-footprint` | Where is some sunlight blocked by the Moon? | region of partial coverage |
| `central-eclipse-path` | Which locations experience a central phase? | track of the umbra or antumbra |
| `local-eclipse-contact` | When does a phase begin or end at the site? | apparent disk boundaries and times |
| `eclipse-magnitude` | How much of the apparent diameter is covered at the specified instant? | fraction of solar diameter obscured |

## Root factorization

```text
eclipse-path
  := Sun, Moon and observer geometry
   x region of partial coverage
   x track of the umbra or antumbra
   x apparent disk boundaries and times
   x fraction of solar diameter obscured
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Magnitude and obscured area | how much of a disk is covered | Read whether the quantity refers to diameter or area. These measures have different geometry. |

## Dependencies and stopping boundary

The geometry entry describes points and frames. Here the observer's location selects the contact sequence along a moving shadow. Observation reports and viewing practice involve separate evidence.

## Selection procedure

**Worked example** · A campus lies outside the path of totality while a field station lies inside it. The two sites share the date and event name.

Use the site-specific circumstances for each caption. A partial phase at campus cannot document totality there.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Regional event notice | Recover the local contact sequence from a regional prediction. |

## Failure signs

Every photograph tagged with the eclipse date is cataloged as a view of the central phase.

## Cross-references

- [Geometric Object, Point, Curve, Path, Length, Shape, Angle, Coordinate System, Reference Frame, and Unit Circle](geometric-reference-structure.md)
- [Motion Measure](motion-measure.md)
- [Target visibility and observing windows](target-visibility.md)

## Sources and provenance

- [Why Do Eclipses Happen? - NASA Science](https://science.nasa.gov/eclipses/geometry/) · science.nasa.gov
- [Eclipses of the Sun and Moon - Astronomy 2e — OpenStax](https://openstax.org/books/astronomy-2e/pages/4-7-eclipses-of-the-sun-and-moon) · openstax.org

The example is synthetic. The choice of distinctions and their application are editorial.
