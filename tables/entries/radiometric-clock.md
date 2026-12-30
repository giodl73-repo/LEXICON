# Radiometric ages and the event a mineral records

Status: candidate anchor entry

## Orientation

A radiometric system uses the decay of a parent isotope with a known decay constant. Interpret parent and daughter measurements with a model for the initial daughter contribution and later exchange. A mineral clock can record crystallization or cooling through closure. A transported grain can be older than its host sediment.

**Does a date from a grain tell me when the surrounding layer formed?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `isotope-pair` | Which radioactive parent and daughter are measured? | clock system |
| `initial-daughter` | How much daughter material was present initially? | starting composition |
| `isotopic-closure` | When did relevant exchange effectively cease? | closure history |
| `decay-interval` | How much elapsed time fits the isotope record? | age estimate |
| `dated-event` | Which event does that time constrain? | geologic interpretation |

## Root factorization

```text
radiometric-clock
  := clock system
   x starting composition
   x closure history
   x age estimate
   x geologic interpretation
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Mineral age and deposition age | a dated grain lies in a layer | Check whether the grain grew during deposition, came from older rock or recorded later heating. |

## Dependencies and stopping boundary

Relative age can order layers without an isotopic calibration. The youngest reliable inherited grain can constrain a maximum depositional age under suitable conditions.

## Selection procedure

**Worked example** · A sandstone contains a grain whose isotope system closed 300 million years ago in its source rock.

The sand could have been deposited much later. Seek evidence of a contemporaneous ash bed before assigning that exact date to sedimentation.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Geologic timescale | Make the link between the clock and a particular rock event explicit. |

## Failure signs

A label gives the whole sedimentary bed the age of a recycled grain.

## Cross-references

- [Superposition and cross-cutting relations](geologic-relative-age.md)
- [Physical Constant](physical-constant.md)
- [Uncertainty budget and component contributions](uncertainty-budget.md)
- [Earthquake distance and the gap between arrivals](seismic-arrival-gap.md)

## Sources and provenance

- [USGS, radiometric time scale](https://pubs.usgs.gov/gip/geotime/radiometric.html) · pubs.usgs.gov
- [USGS, a beginner’s guide to dating rocks](https://www.usgs.gov/observatories/yvo/news/a-beginners-guide-dating-rocks) · www.usgs.gov

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
