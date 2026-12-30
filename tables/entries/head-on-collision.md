# When one billiard ball stops and the other leaves

Status: candidate anchor entry

## Orientation

For two equal masses in a one-dimensional elastic collision with negligible external impulse, conservation of momentum and kinetic energy imply exchanged velocities for a nontrivial collision. If the second ball starts at rest, the first comes to rest. A glancing hit, different masses, spin or energy loss changes the prediction.

**Why does the first ball stop in a direct hit?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `collision-axis` | Can the motion be treated along one line? | head-on geometry |
| `mass-match` | Are the moving bodies equal in mass? | mass condition |
| `initial-rest` | Which object begins stationary? | initial velocities |
| `elastic-condition` | Is translational kinetic energy conserved in the model? | elastic collision idealization |
| `velocity-exchange` | Which body leaves with each initial velocity? | post-collision assignment |

## Root factorization

```text
head-on-collision
  := head-on geometry
   x mass condition
   x initial velocities
   x elastic collision idealization
   x post-collision assignment
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Momentum transfer and full velocity exchange | one body speeds up while the other slows | Check mass equality and kinetic energy as well as total momentum. |

## Dependencies and stopping boundary

A real rolling ball can retain spin and subsequently move under friction. The exchange describes velocities just after the idealized impact.

## Selection procedure

**Worked example** · Two equal carts approach contact with speeds four and zero meters per second. They rebound elastically along the track.

The first stops and the second leaves at four. If they stuck together at two instead, momentum would still balance but kinetic energy would decrease.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Conservation law | List the extra conditions needed before predicting a complete stop. |

## Failure signs

A player expects the cue ball to stop after every off-center shot.

## Cross-references

- [Motion Measure](motion-measure.md)
- [Work, Energy, and Power](work-energy-power.md)
- [Stock, Flow, Accumulation, Balance, and Conservation](stock-flow-balance.md)
- [Impulse and the area under a force pulse](mechanical-impulse.md)

## Sources and provenance

- [OpenStax, elastic and inelastic collisions](https://openstax.org/books/physics/pages/8-3-elastic-and-inelastic-collisions) · openstax.org
- [Physics Classroom, elastic collisions](https://www.physicsclassroom.com/PhysicsClassroom/media/LessonPlans/HonorsPhysics/MomentumCollisions/ElasticCollisions.pdf) · www.physicsclassroom.com
- [OpenStax, conservation of momentum](https://openstax.org/books/physics/pages/8-2-conservation-of-momentum) · openstax.org

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
