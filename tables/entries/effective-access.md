# Accessibility and effective access

Status: candidate anchor entry

## Orientation

A facility can be nearby and still be unusable at the needed time. Effective access combines a viable route, an opportunity to receive service, eligibility and the requirements of a particular person or group.

**Can someone actually reach and use the service?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `physical-reachability` | Can the person reach the destination by the available route? | route, travel mode and duration |
| `temporal-availability` | Does the service operate when arrival is possible? | arrival times and service windows |
| `service-eligibility` | Who can use it upon arrival? | conditions for the requested service |
| `practical-usability` | What resources or support are required to use it? | cost, communication and accommodation |
| `realized-access` | Who obtained the service and whose need is still unobserved? | observed receipt and unmet need |

## Root factorization

```text
effective-access
  := route, travel mode and duration
   x arrival times and service windows
   x conditions for the requested service
   x cost, communication and accommodation
   x observed receipt and unmet need
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Proximity and usable access | nearby destination | Trace the complete trip and service interaction for the same user. |

## Dependencies and stopping boundary

Spatial context describes routes. This entry asks whether an identifiable user can complete a service interaction. Geographic catchments apply such assumptions across origins.

## Selection procedure

**Worked example** · A branch is ten minutes away by bus, but the first arrival follows the last appointment. A more distant branch offers evening appointments.

Match timetables to appointment slots and the return trip. Keep actual uptake separate from a feasible itinerary.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Facility locator | Test the sequence of travel, scheduling and service requirements for a particular user. |

## Failure signs

Any destination within a radius is counted as usable at all times.

## Cross-references

- [Location, Region, Containment, Proximity, Route, and Network](spatial-operating-context.md)
- [Function, Impairment, Activity Limitation, Disability, and Participation](function-impairment-activity-limitation-disability-participation.md)

## Sources and provenance

- [Benchmarking Accessibility in Cities · ITF](https://www.itf-oecd.org/benchmarking-accessibility-cities) · itf-oecd.org
- [What does this tool measure? · ITF](https://www.itf-oecd.org/node/27057) · itf-oecd.org

The example is synthetic. The comparison is an editorial application of the cited material.
