# Relative sea level and vertical land motion

Status: candidate anchor entry

## Orientation

A tide gauge records water level relative to the land that supports it. The local trend reflects changes in water height and movement of that land. A global mean is a spatial summary and answers a different question.

**How can sea level rise faster at one harbor than in the global series?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `local-water-surface` | Which water surface does the station observe? | sea surface position at a site |
| `vertical-land-motion` | Is the land rising or subsiding? | movement of the supporting benchmark |
| `relative-sea-level-change` | What change affects the local shoreline? | water motion relative to land |
| `geocentric-sea-level` | Which trend excludes local benchmark motion? | sea surface relative to an Earth-centered frame |
| `global-mean-sea-level` | Which aggregate is the comparison using? | spatial average over the ocean |

## Root factorization

```text
relative-sea-level
  := sea surface position at a site
   x movement of the supporting benchmark
   x water motion relative to land
   x sea surface relative to an Earth-centered frame
   x spatial average over the ocean
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Local relative rise and global mean rise | a water-level trend over time | Identify the local land reference and the spatial support of each series before comparing slopes. |

## Dependencies and stopping boundary

Climate baselines define departures from a chosen period. This entry asks how movement of the reference itself enters a relative trend. Regional circulation and other processes may also contribute.

## Selection procedure

**Worked example** · In a common frame the water rises two millimeters in a year while the supporting land drops one millimeter.

The local water-to-land separation increases by three millimeters. Keep this arithmetic illustration separate from any long-term trend estimate.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Trend line | Specify whether the land moves with the measuring origin. |

## Failure signs

A coastal gauge trend is copied into a global mean series without a spatial or reference adjustment.

## Cross-references

- [Geographic Place, Environment, Weather, Climate, Earth System, and Environmental Change](geographic-place-environment-weather-climate-earth-system-environmental-change.md)
- [Climate baseline and anomaly](climate-anomaly.md)
- [Vertical datums and height reference surfaces](vertical-datum.md)

## Sources and provenance

- [What is the difference between local sea level and global sea level?](https://oceanservice.noaa.gov/facts/sealevel-global-local.html) · oceanservice.noaa.gov
- [Tracking sea level rise ... and fall — National Oceanic and Atmospheric Administration](https://www.noaa.gov/explainers/tracking-sea-level-rise-and-fall) · www.noaa.gov
- [Sea Level Trends and Extremes](https://www.tidesandcurrents.noaa.gov/trends-and-extremes/) · www.tidesandcurrents.noaa.gov

The example is synthetic. The choice of distinctions and their application are editorial.
