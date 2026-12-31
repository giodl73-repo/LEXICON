# Radial velocity and transverse stellar motion

Status: candidate anchor entry

## Orientation

Radial velocity is the component along the line of sight relative to a stated observer or origin. Transverse speed describes motion across it. Proper motion is angular and requires a distance to yield a transverse speed.

**Does a spectral shift tell us how fast a star crosses the sky?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `line-of-sight-direction` | Which axis defines approaching or receding? | observer and target direction |
| `radial-motion-component` | Which motion projects along that axis? | line shift and velocity convention |
| `velocity-correction-frame` | What observer motion has been removed? | observer motion and adopted origin |
| `transverse-motion-component` | How rapidly does the star move across the line of sight? | angular rate and distance |
| `stellar-space-velocity` | Which components are available for the full motion? | combined velocity components |

## Root factorization

```text
stellar-velocity
  := observer and target direction
   x line shift and velocity convention
   x observer motion and adopted origin
   x angular rate and distance
   x combined velocity components
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Angular drift and transverse speed | motion across the sky | Compare two stars with equal angular rates at different distances. Their transverse speeds differ. |

## Dependencies and stopping boundary

The motion entry defines velocity. This decomposition asks which components astronomical measurements constrain. Interpreting a spectral shift requires attention to other possible sources of line displacement.

## Selection procedure

**Worked example** · A star has little measured radial motion yet its catalog position changes appreciably over a decade.

Use angular motion and distance to investigate the transverse component. A small radial value alone places no comparable upper bound on it.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Spectral velocity column | Identify the velocity projection and correction frame. |

## Failure signs

A near-zero line-of-sight velocity is treated as a stationary star.

## Cross-references

- [Motion Measure](motion-measure.md)
- [Periodic and Wave Quantity](periodic-wave-quantity.md)
- [Annual parallax and stellar proper motion](stellar-parallax.md)

## Sources and provenance

- [Astronomy 1144: Lecture 6](https://www.astronomy.ohio-state.edu/thompson.1847/1144/Lecture6.html) · www.astronomy.ohio-state.edu
- [Using Spectra to Measure Stellar Radius, Composition, and Motion - Astronomy — OpenStax](https://openstax.org/books/astronomy/pages/17-4-using-spectra-to-measure-stellar-radius-composition-and-motion?query=elements+heavier+than+helium) · openstax.org

The example is synthetic. The choice of distinctions and their application are editorial.
