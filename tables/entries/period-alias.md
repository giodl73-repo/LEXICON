# Period aliases and the sampling window

Status: candidate anchor entry

## Orientation

A set of observation times can sample distinct periodic signals at nearly indistinguishable phases. The sampling window then contributes aliases to a period search. Extra observations are especially informative when the proposed signals predict different values.

**Could the observing cadence make two periods look alike?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `sampling-window-function` | When did measurements constrain the signal? | actual times and gaps |
| `trial-frequency` | Which repetition rate is being tested? | candidate cycles per unit time |
| `phase-folding` | Which observations fall at similar trial phases? | observation time relative to a trial period |
| `alias-peak` | Which other peak can the cadence generate? | alternative frequency coupled to sampling |
| `off-cadence-test` | When could the rival periods be separated? | new observation where predictions diverge |

## Root factorization

```text
period-alias
  := actual times and gaps
   x candidate cycles per unit time
   x observation time relative to a trial period
   x alternative frequency coupled to sampling
   x new observation where predictions diverge
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| A physical period and a sampling alias | a peak in a frequency search | Change the observation times or model the window. Check the competing predictions where the old cadence gave them similar phases. |

## Dependencies and stopping boundary

Periodic quantities define frequency and phase. Here identifiability depends on the times sampled. A strong peak alone cannot specify the source of variability.

## Selection procedure

**Worked example** · A telescope measures a star once per night at similar local times. Two trial periods fit those phases and disagree at an intermediate time.

Schedule an observation when their predictions separate and the source is visible. Check the new value against both predictions.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Periodogram | Use a rival frequency to choose the next observation time. |

## Failure signs

The tallest peak is treated as unique even when another peak follows the observing cadence.

## Cross-references

- [Periodic and Wave Quantity](periodic-wave-quantity.md)
- [Sampling frame and coverage error](frame-coverage.md)
- [Transit photometry and candidate signals](transit-photometry.md)

## Sources and provenance

- [Lomb-Scargle Periodograms — Astropy v8.0.3](https://docs.astropy.org/en/stable/timeseries/lombscargle.html) · docs.astropy.org
- [Time Series (astropy.timeseries) — Astropy v8.0.3](https://docs.astropy.org/en/stable/timeseries/index.html?highlight=timeseries) · docs.astropy.org

The example is synthetic. The choice of distinctions and their application are editorial.
