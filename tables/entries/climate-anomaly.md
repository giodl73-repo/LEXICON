# Climate baseline and anomaly

Status: candidate anchor entry

## Orientation

A climate anomaly is a departure from a stated reference value for a variable, place and time of year. Changing the reference can change the reported departure even when the observation stays fixed.

**Which reference period gives a departure meaning?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `climatological-normal` | Which long-period statistic supplies the comparison? | variable, station and reference years |
| `seasonal-reference` | Which month or season is being matched? | calendar window and aggregation |
| `absolute-anomaly` | How far above or below the reference is the observation? | observed value minus reference value |
| `relative-anomaly` | What relative departure is defined for this quantity? | normalization and nonzero baseline |
| `rebasing` | How much of the reported change follows from replacing the baseline? | old and new reference values |

## Root factorization

```text
climate-anomaly
  := variable, station and reference years
   x calendar window and aggregation
   x observed value minus reference value
   x normalization and nonzero baseline
   x old and new reference values
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Anomaly change and observation change | difference between reported values | Express both observations against the same reference first. |

## Dependencies and stopping boundary

Climate supplies the long-term context. This entry handles the construction and comparison of departures. A departure by itself cannot attribute a cause.

## Selection procedure

**Worked example** · A synthetic July mean of 22 °C is 2 °C above a 20 °C reference and 1 °C above a 21 °C reference. The observation is identical.

List the station, month, statistic and years for each reference. Ratios of Celsius readings depend on an arbitrary zero, so use a temperature difference here.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Weather log | Recompute departures on a common baseline and calendar window. |

## Failure signs

An apparent trend tracks a change of reference years.

## Cross-references

- [Geographic Place, Environment, Weather, Climate, Earth System, and Environmental Change](geographic-place-environment-weather-climate-earth-system-environmental-change.md)
- [Comparative Quantity](comparative-quantity.md)

## Sources and provenance

- [Understanding Climate Normals · National Oceanic and Atmospheric Administration](https://noaa.gov/explainers/understanding-climate-normals) · noaa.gov
- [WMO Climate Normals · National Centers for Environmental Information (NCEI)](https://www.ncei.noaa.gov/products/wmo-climate-normals) · ncei.noaa.gov

The example is synthetic. The comparison is an editorial application of the cited material.
