# Twilight definitions and local darkness

Status: candidate anchor entry

## Orientation

Twilight conventions divide the interval around sunrise and sunset by the angular position of the Sun's center below the horizon. Civil, nautical and astronomical twilight use different limits. Actual sky brightness also depends on atmospheric and local conditions.

**Which definition of twilight supplies the time on this chart?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `solar-depression` | How far below the horizon is the solar center? | angle of the Sun below the horizon |
| `civil-twilight-limit` | When is the center six degrees below the horizon? | six-degree convention |
| `nautical-twilight-limit` | When does the center reach twelve degrees below the horizon? | twelve-degree convention |
| `astronomical-twilight-limit` | When does the center reach eighteen degrees below the horizon? | eighteen-degree convention |
| `twilight-occurrence` | Does the Sun reach that limit on this date? | latitude, date and crossing of the chosen limit |

## Root factorization

```text
twilight
  := angle of the Sun below the horizon
   x six-degree convention
   x twelve-degree convention
   x eighteen-degree convention
   x latitude, date and crossing of the chosen limit
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Astronomical twilight and observed darkness | an evening sky with little sunlight | Identify the geometric limit first. Then inspect the site for moonlight, haze and artificial light. |

## Dependencies and stopping boundary

A time interval measures elapsed time. Twilight describes a geometric condition whose duration depends on date and latitude. Any local visibility threshold requires its own observation.

## Selection procedure

**Worked example** · A summer table lists an evening civil limit but leaves the astronomical column blank at a high-latitude site.

Inspect the minimum solar elevation for that night. The selected limit may never be crossed.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Sunset timetable | Identify the solar depression convention before comparing observing sessions. |

## Failure signs

An empty astronomical twilight field is silently replaced by sunset.

## Cross-references

- [Geographic Place, Environment, Weather, Climate, Earth System, and Environmental Change](geographic-place-environment-weather-climate-earth-system-environmental-change.md)
- [Instant, Duration, Interval, Deadline, and Schedule](temporal-organization.md)
- [Target visibility and observing windows](target-visibility.md)

## Sources and provenance

- [Rise, Set, and Twilight Definitions](https://aa.usno.navy.mil/faq/RST_defs) · aa.usno.navy.mil
- [Ch. 4 Summary - Astronomy 2e — OpenStax](https://openstax.org/books/astronomy-2e/pages/4-summary) · openstax.org

The example is synthetic. The choice of distinctions and their application are editorial.
