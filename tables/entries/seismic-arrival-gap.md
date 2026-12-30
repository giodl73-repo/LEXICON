# Earthquake distance and the gap between arrivals

Status: candidate anchor entry

## Orientation

A faster P wave normally reaches a station before a slower S wave from the same event. Their arrival-time difference constrains distance under a travel-time model. A single gap gives no unique bearing. In a simplified known-depth exercise, distances from several well-placed stations can constrain an epicenter. Actual inversions also address depth, origin time and Earth structure.

**Can one station locate an earthquake from the P and S waves?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `phase-pick` | Which onsets belong to the two waves from this event? | matched arrival observations |
| `arrival-difference` | How far apart are the arrivals in time? | S minus P interval |
| `travel-time-model` | Which speeds and paths convert the lag to distance? | assumed propagation structure |
| `station-geometry` | Which possible locations agree with each station? | independent location constraints |
| `source-depth` | Is the source below the mapped surface by a known amount? | focus to epicenter relation |

## Root factorization

```text
seismic-arrival-gap
  := matched arrival observations
   x S minus P interval
   x assumed propagation structure
   x independent location constraints
   x focus to epicenter relation
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Focus and epicenter | one earthquake is located | Distinguish the subsurface source from the surface point above it. A travel path may include depth. |

## Dependencies and stopping boundary

A map circle is a teaching approximation. Network solutions can use many phases and quantify residuals and location uncertainty.

## Selection procedure

**Worked example** · A station records a larger P-to-S gap than a neighboring station for the same event.

Under the same suitable travel-time model the first may be farther away. Draw both distance constraints. If they intersect twice, use another station or further evidence.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Arrival-time chart | Explain why a distance estimate cannot point to one town by itself. |

## Failure signs

A report chooses the nearest named town anywhere on the first distance circle.

## Cross-references

- [Motion Measure](motion-measure.md)
- [Georeferencing and the choice of control points](map-georeferencing.md)
- [Position uncertainty and mapped displacement](map-position-uncertainty.md)
- [Radiometric ages and the event a mineral records](radiometric-clock.md)

## Sources and provenance

- [USGS, earthquake travel times](https://www.usgs.gov/programs/earthquake-hazards/earthquake-travel-times) · www.usgs.gov
- [IRIS, locating earthquakes](https://www.iris.edu/hq/inclass/fact-sheet/how_are_earthquakes_located) · www.iris.edu

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
