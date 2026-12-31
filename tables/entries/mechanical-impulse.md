# Impulse and the area under a force pulse

Status: candidate anchor entry

## Orientation

The impulse of the net force over a time interval equals the change in momentum. For one direction the signed area under the force-time graph gives that component of impulse. A lower average force over a longer time can deliver the same impulse. Peak force alone cannot settle the comparison.

**Why can a smaller force stop the same cart?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `impulse-body` | Whose momentum is being tracked? | chosen body |
| `contact-interval` | When does the interaction start and end? | time of application |
| `net-force-area` | How much signed area lies under the force trace? | integrated net force |
| `momentum-jump` | What final momentum follows from that impulse? | change from initial momentum |
| `peak-load` | What largest force occurs during contact? | extreme instantaneous force |

## Root factorization

```text
mechanical-impulse
  := chosen body
   x time of application
   x integrated net force
   x change from initial momentum
   x extreme instantaneous force
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Impulse and work | force acts during a change | Integrate force over time to track momentum and along displacement to track energy. |

## Dependencies and stopping boundary

Average force requires a duration. A matching impulse leaves the detailed force history and peak loading unresolved.

## Selection procedure

**Worked example** · A cart carries six kilogram meters per second to the right. A steady opposing three newtons acts for two seconds.

The impulse is six newton seconds to the left. The final momentum is zero. A steady opposing six newtons for one second gives the same result.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Force graph | Reconcile two stops with different average forces and identical momentum changes. |

## Failure signs

A student compares the tallest points of two pulses without checking their widths.

## Cross-references

- [Motion Measure](motion-measure.md)
- [Force](force.md)
- [Work, Energy, and Power](work-energy-power.md)
- [When one billiard ball stops and the other leaves](head-on-collision.md)

## Sources and provenance

- [OpenStax, impulse](https://openstax.org/books/college-physics/pages/8-2-impulse) · openstax.org
- [OpenStax, linear momentum and force](https://openstax.org/books/physics/pages/8-1-linear-momentum-force-and-impulse) · openstax.org

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
