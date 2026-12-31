# Buoyancy and the amount of fluid displaced

Status: candidate anchor entry

## Orientation

The buoyant force equals the weight of the displaced fluid. An object floating freely at rest displaces enough fluid to balance its own weight. Shape can enclose a large volume with little mass. A fully immersed rigid object displaces its exterior volume even if it is held down.

**Why can a heavy hollow object float?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `immersed-extent` | How much volume lies below the surface? | displaced fluid volume |
| `buoyant-force` | What does that volume of fluid weigh? | upward pressure resultant |
| `floating-equilibrium` | Which downward load must be balanced? | supported weight |
| `reserve-volume` | How much additional volume can be immersed before flooding? | remaining displacement capacity |
| `external-support` | What other forces enter the balance? | tether or contact force |

## Root factorization

```text
fluid-displacement
  := displaced fluid volume
   x upward pressure resultant
   x supported weight
   x remaining displacement capacity
   x tether or contact force
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Floating and suspended by a support | an object stays at one height | List every external force. Equal weight and buoyancy follow only when those are the only relevant vertical forces. |

## Dependencies and stopping boundary

The balance does not guarantee stability against tipping. A change of shape, flooding or trapped gas can change the displaced volume.

## Selection procedure

**Worked example** · A freely floating model weighs as much as two liters of water. A small load adds the weight of half a liter without flooding it.

The new equilibrium displaces two and a half liters. Predict the level change from the shape of the hull if needed.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Density comparison | Trace how a change in load changes the submerged volume. |

## Failure signs

A drawing uses the entire hull volume as the displacement even with most of the hull above water.

## Cross-references

- [Matter and Load Measure](matter-load-measure.md)
- [Geometric Measure](geometric-measure.md)
- [Force](force.md)
- [Water depth and hydrostatic pressure](hydrostatic-head.md)

## Sources and provenance

- [OpenStax, fluid mechanics](https://openstax.org/books/university-physics-volume-1/pages/14-summary) · openstax.org
- [LibreTexts, Archimedes’ principle](https://phys.libretexts.org/Courses/Prince_Georges_Community_College/General_Physics_I%3A_Classical_Mechanics/51%3A_Fluid_Statics/51.01%3A_Archimedes_Principle) · phys.libretexts.org

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
