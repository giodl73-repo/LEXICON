# Diffusive spread and the square root of time

Status: candidate anchor entry

## Orientation

For ordinary free diffusion with constant diffusivity, the mean squared displacement along one axis equals twice the diffusion coefficient times elapsed time. Its square root is a characteristic distance. Random displacements can cancel in the mean while their squared magnitudes grow. A steady drift adds a different contribution.

**Why does spreading twice as far take much more than twice as long?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `displacement-origin` | Where and when did tracking begin? | initial position and instant |
| `mean-drift` | Does the center of the ensemble move? | average directed motion |
| `diffusivity` | What coefficient relates spread to elapsed time? | length squared per time |
| `mean-square-displacement` | How are the signed moves combined? | mean squared displacement |
| `diffusion-distance` | What distance scale comes from that mean square? | root mean square displacement |

## Root factorization

```text
diffusion-scale
  := initial position and instant
   x average directed motion
   x length squared per time
   x mean squared displacement
   x root mean square displacement
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Diffusion and steady drift | positions change over time | Compare widening about the center with movement of the center itself. Both can occur together. |

## Dependencies and stopping boundary

Boundaries, currents and varying diffusivity can change the scaling. A typical displacement differs from total distance traveled.

## Selection procedure

**Worked example** · A cloud spreads by one millimeter in root mean square displacement after one second in an ideal one-dimensional model.

At four seconds the characteristic displacement is two millimeters. The distance traveled by any one wandering particle can be much greater.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Transport equation | Connect the square-root law to a practical change of time scale. |

## Failure signs

A researcher doubles the observation time and expects twice the diffusive width.

## Cross-references

- [Motion Measure](motion-measure.md)
- [Distribution, Shape, Skewness, Tail, Outlier, and Extreme Value](distribution-shape-skewness-tail-outlier-extreme-value.md)
- [Probability, Risk, and Uncertainty](probability-risk-uncertainty.md)
- [Terminal settling and the time for dust to fall](particle-settling.md)

## Sources and provenance

- [OpenStax, molecular transport](https://openstax.org/books/college-physics-2e/pages/12-7-molecular-transport-phenomena-diffusion-osmosis-and-related-processes) · openstax.org
- [LibreTexts, Brownian motion](https://phys.libretexts.org/Bookshelves/Thermodynamics_and_Statistical_Mechanics/Fluctuations_Near_Equilibrium/05%3A_Einstein_and_Markov_Equations_for_Brownian_Motion-_Historical_Foundations_and_Modern_Perspective) · phys.libretexts.org

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
