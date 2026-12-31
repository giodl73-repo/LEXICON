# Traffic exposure and conflict

Status: candidate anchor entry

## Orientation

Traffic exposure describes opportunities for an event under a specified movement, place and time. A conflict is a defined interaction observed under a protocol. A crash is a different endpoint. Their counts have different observation processes and denominators.

**What is the denominator for a road safety comparison?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `crossing-exposure` | How many crossings occurred in the covered period? | crossing movements and observation window |
| `conflict-opportunity` | Which movements could interact under this definition? | intersecting paths and timing |
| `observed-traffic-conflict` | Which encounters met the study's conflict rule? | interaction criterion and observer protocol |
| `crash-frequency` | How many crashes were recorded under the inclusion rule? | recorded events, location and interval |
| `exposure-based-rate` | Which denominator corresponds to those events? | matched events and exposure unit |

## Root factorization

```text
traffic-exposure
  := crossing movements and observation window
   x intersecting paths and timing
   x interaction criterion and observer protocol
   x recorded events, location and interval
   x matched events and exposure unit
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Few events and low risk per crossing | small observed count | Match movement, coverage and time. Check whether avoidance changes who is present. |

## Dependencies and stopping boundary

General exposure and sampling own the underlying ideas. This inquiry specifies how movements and recorded interactions correspond. Site decisions require additional local evidence and appropriate review.

## Selection procedure

**Worked example** · One site records two crashes in 100,000 crossings. Another records one in 10,000 over the same period. The second has the lower count and the higher observed rate.

Express both as events per 100,000 crossings, 2 and 10. Report the small event counts and missing trips before considering any broader interpretation.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Incident register | Align a defined event count with exposure in the same movements and interval. |

## Failure signs

Daytime crossings form the denominator for a full-day crash count.

## Cross-references

- [Hazard, Exposure, Harm, Vulnerability, and Safety](hazard-exposure-harm-safety.md)
- [Population, Sample, Estimand, Estimate, and Generalization](sampling-generalization.md)

## Sources and provenance

- [Gather Data - Guidebook on Identification of High Pedestrian Crash Locations , April 2018 - FHWA-HRT-17-106](https://www.fhwa.dot.gov/publications/research/safety/17106/004.cfm) · fhwa.dot.gov
- [FHWA, definitions of risk and exposure in transportation safety](https://highways.fhwa.dot.gov/sites/fhwa.dot.gov/files/2022-06/fhwasa17014.pdf#page=12) · highways.fhwa.dot.gov

The example is synthetic. The comparison is an editorial application of the cited material.
