# Terminal settling and the time for dust to fall

Status: candidate anchor entry

## Orientation

If a particle has reached a steady downward speed, divide the fall height by that speed. For an isolated small dense sphere at low Reynolds number in a continuum fluid, Stokes settling speed is proportional to diameter squared and the density difference and inversely proportional to dynamic viscosity. Air currents, shape and very small sizes can change the estimate.

**How long will dust take to settle in still air?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `settling-height` | How far must the particle fall relative to the floor? | vertical path |
| `terminal-balance` | When does drag balance weight less buoyancy? | steady settling regime |
| `particle-scale` | What effective diameter and shape apply? | drag geometry |
| `relative-fall-speed` | How fast does it fall relative to the surrounding fluid? | terminal speed |
| `air-motion` | How does the air itself move relative to the room? | drift of the reference fluid |

## Root factorization

```text
particle-settling
  := vertical path
   x steady settling regime
   x drag geometry
   x terminal speed
   x drift of the reference fluid
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Falling through air and reaching the floor | the particle descends relative to the fluid | Add the vertical air motion before turning a relative speed into a time to the floor. |

## Dependencies and stopping boundary

For tiny aerosols slip and diffusion can matter. A single fall time cannot certify air quality or complete removal.

## Selection procedure

**Worked example** · Suppose a measured terminal speed is one millimeter per second and the drop is two meters in still air.

Divide 2,000 millimeters by one millimeter per second. The result is 2,000 seconds, about 33 minutes. An upward draft of the same speed erases this net descent in the model.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Particle-size table | Identify the extra observations needed to turn a speed into a room-scale time. |

## Failure signs

A single settling time is copied from coarse grains to fine particles in a moving airstream.

## Cross-references

- [Matter and Load Measure](matter-load-measure.md)
- [Motion Measure](motion-measure.md)
- [Force](force.md)
- [Diffusive spread and the square root of time](diffusion-scale.md)

## Sources and provenance

- [Penn State, Stokes particle settling](https://www.me.psu.edu/cimbala/me433/Lesson_Notes/ME433_Lesson_10_C_Stokes_Particle_Settling.pdf) · www.me.psu.edu
- [OpenStax, drag and terminal speed](https://openstax.org/books/university-physics-volume-1/pages/6-4-drag-force-and-terminal-speed) · openstax.org

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
