# Echo ranging and the round trip

Status: candidate anchor entry

## Orientation

In a simple pulse-echo measurement the pulse travels out to a reflector and back. For a stationary single transducer and approximately uniform sound speed, one-way range equals speed times round-trip travel time divided by two. Check which surface produced the return and where the probe sits relative to the desired datum.

**Why does a distance meter divide the echo time by two?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `transducer-origin` | Where does the timed path start and end? | instrument position |
| `echo-identity` | Which reflection triggered the range report? | returning surface |
| `two-way-delay` | What interval separates transmission and return? | round-trip time |
| `propagation-speed` | Which sound speed is appropriate to the medium? | path speed |
| `range-correction` | How does the acoustic range compare with an independent depth? | offset and consistency check |

## Root factorization

```text
echo-ranging
  := instrument position
   x returning surface
   x round-trip time
   x path speed
   x offset and consistency check
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Range to the bottom and total water depth | a vertical path reaches the bed | Add the submerged distance from the surface to the transducer when converting a downward range to total depth. |

## Dependencies and stopping boundary

A slanted beam measures along its path. A sound speed profile, moving surface or ambiguous reflection can require a more elaborate model.

## Selection procedure

**Worked example** · An underwater transducer records a bottom echo after four milliseconds. Use an illustrative sound speed of 1,500 meters per second.

The round trip is six meters and the one-way range three meters. A probe 20 centimeters below the surface implies 3.2 meters of total depth for a vertical return.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Sonar readout | Explain the factor of two and the offset from the waterline. |

## Failure signs

A depth report doubles the range by treating the whole echo delay as outward travel.

## Cross-references

- [Sound production and audition](sound-audition.md)
- [Periodic and Wave Quantity](periodic-wave-quantity.md)
- [Motion Measure](motion-measure.md)
- [A water-level sensor and its installation zero](level-transducer-datum.md)

## Sources and provenance

- [NOAA, what is sonar](https://oceanservice.noaa.gov/facts/sonar.html?ftag=MSF0951a18) · oceanservice.noaa.gov
- [OpenStax, speed of sound and echoes](https://openstax.org/books/physics/pages/14-1-speed-of-sound-frequency-and-wavelength) · openstax.org

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
