# Transit photometry and candidate signals

Status: candidate anchor entry

## Orientation

Transit photometry monitors brightness as an object passes in front of a luminous source. Depth, duration and repeated timing constrain possible interpretations. Stellar variability, blended light and eclipsing stellar companions can also produce dips.

**What makes a dip in a light curve a transit candidate?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `out-of-transit-level` | Which brightness serves as the reference? | baseline flux and surrounding times |
| `transit-depth` | How large is the temporary drop? | fractional loss relative to the baseline |
| `transit-duration` | How long does the event last? | ingress and egress times |
| `transit-ephemeris` | When should a similar event appear? | reference event and recurrence interval |
| `astrophysical-false-positive` | Which alternative could mimic the shape or timing? | competing source of the loss |

## Root factorization

```text
transit-photometry
  := baseline flux and surrounding times
   x fractional loss relative to the baseline
   x ingress and egress times
   x reference event and recurrence interval
   x competing source of the loss
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| A transit candidate and a confirmed planet | a measurable dip in brightness | Check for other luminous sources and independent constraints on the companion before assigning a physical identity. |

## Dependencies and stopping boundary

Signal and noise describes detectability. This entry concerns the light lost during an alignment. Deriving system properties requires a physical model and source checks.

## Selection procedure

**Worked example** · Two dips occur ten days apart. The target aperture includes a faint neighboring pair of stars.

Predict the next dip and compare images during and outside it. Locate the variable source before assigning a host.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Light curve | Identify both the dip and its possible origin before naming the companion. |

## Failure signs

Every repeating dip is counted as a planet around the brightest star in the image.

## Cross-references

- [Information, Data, Record, Schema, Signal, and Noise](information-data-signal-noise.md)
- [Prediction, Forecast, Conditional Projection, Backtest, and Forecast Skill](prediction-forecast-conditional-projection-backtest-skill.md)
- [Eclipsing binary stars and orbital cycles](eclipsing-binary.md)

## Sources and provenance

- [What’s a transit? - NASA Science](https://science.nasa.gov/exoplanets/whats-a-transit/) · science.nasa.gov
- [How do you find – and confirm – a planet? 10 things about the search for exoplanets - NASA Science](https://science.nasa.gov/universe/exoplanets/how-do-you-find-and-confirm-a-planet-10-things-about-the-search-for-exoplanets/) · science.nasa.gov
- [Search for New Worlds at Home With NASA’s Planet Patrol Project - NASA Science](https://science.nasa.gov/get-involved/citizen-science/search-for-new-worlds-at-home-with-nasa-s-planet-patrol-project/) · science.nasa.gov

The example is synthetic. The choice of distinctions and their application are editorial.
