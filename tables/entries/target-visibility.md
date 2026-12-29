# Target visibility and observing windows

Status: candidate anchor entry

## Orientation

An observing window is the interval during which a target satisfies the observer's pointing and visibility constraints. Actual data may cover only a fraction of that window. A scheduled visit can include acquisition and interruptions as well as integration.

**Was the astronomical target observable during the proposed visit?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `target-direction` | Which direction must the observatory reach? | sky position and reference epoch |
| `field-of-regard` | Which directions can the instrument access at this time? | permitted pointing region |
| `visibility-interval` | When is the target available to the observatory? | overlap of target and permitted directions |
| `science-exposure` | Which parts of the visit supplied data? | usable integration on the target |
| `observing-gap` | When could an event have escaped observation? | missing coverage and cause |

## Root factorization

```text
target-visibility
  := sky position and reference epoch
   x permitted pointing region
   x overlap of target and permitted directions
   x usable integration on the target
   x missing coverage and cause
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Scheduled visit and usable exposure | a block on the observing calendar | Intersect the pointing window with the intervals that actually recorded the target. |

## Dependencies and stopping boundary

Frame coverage identifies opportunities for observation. The present question requires a sky direction and a moving observer with pointing restrictions. Detectability also depends on signal and instrument response.

## Selection procedure

**Worked example** · A visit runs for forty minutes. Acquisition occupies ten minutes and the target passes behind Earth for the last five.

Compare the event time with the remaining twenty-five minutes of usable exposure.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Observing schedule | Recover the usable part of a visit before interpreting a gap. |

## Failure signs

The entire allocated visit is counted as continuous evidence against a brief event.

## Cross-references

- [Sampling frame and coverage error](frame-coverage.md)
- [Instant, Duration, Interval, Deadline, and Schedule](temporal-organization.md)
- [Twilight definitions and local darkness](twilight.md)

## Sources and provenance

- [Orbital Visibility and Scheduling — STScI](https://www.stsci.edu/hst/proposing/phase-i/proposal-planning-toolbox/orbital-visibility-and-scheduling) · www.stsci.edu
- [JWST Target Observability and Observatory Coordinate System - JWST User Documentation](https://jwst-docs.stsci.edu/jwst-observatory-hardware/jwst-target-observability-and-observatory-coordinate-system) · jwst-docs.stsci.edu

The example is synthetic. The choice of distinctions and their application are editorial.
