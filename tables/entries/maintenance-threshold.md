# Maintenance interval and intervention threshold

Status: candidate anchor entry

## Orientation

An inspection interval schedules observation. An intervention threshold identifies a condition that triggers review or work. The time between checks, the rate of change and the delay before action all affect the meaning of a threshold.

**What justifies acting now?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `inspection-cadence` | When is the next observation due? | clock, usage or event basis |
| `condition-trend` | How has the relevant property changed? | comparable measurements and elapsed use |
| `maintenance-trigger` | Which finding calls for a response? | criterion and decision owner |
| `intervention-lead-time` | When could the response take effect? | delay between decision and completion |
| `maintenance-window` | When can work occur under the plan? | available access and operating constraints |

## Root factorization

```text
maintenance-threshold
  := clock, usage or event basis
   x comparable measurements and elapsed use
   x criterion and decision owner
   x delay between decision and completion
   x available access and operating constraints
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Review date and action threshold | maintenance planning | Ask whether the calendar schedules an inspection or calls for action regardless of condition. |

## Dependencies and stopping boundary

Use monitoring for feedback logic. This entry interprets the separation between measurement, trigger, authorization and scheduling in an existing maintenance plan.

## Selection procedure

**Worked example** · A fictional exhibit checks a projector each quarter. Its service agreement calls for a review if brightness falls outside a specified range. A complaint arrives between checks.

Compare the complaint with a calibrated observation and consult the authorized trigger. The next scheduled date alone says little about current condition.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Service calendar | Separate a planned observation from a condition-triggered response. |

## Failure signs

A fixed inspection interval is presented as evidence that a trigger has yet to be reached.

## Cross-references

- [Reliability, Availability, Maintainability, Resilience, and Recovery](dependability-reliability-availability-resilience.md)
- [Objective, Control, Monitoring, and Response](control-monitoring-response.md)

## Sources and provenance

- [Linkages - Pavement Policy - Design & Analysis - Pavements - Federal Highway Administration](https://www.fhwa.dot.gov/pavement/pavementpolicy/linkages/pavementmanagement/) · fhwa.dot.gov
- [Handbook for Including Ancillary Assets in Transportation Asset Management Programs](https://www.fhwa.dot.gov/publications/research/infrastructure/19068/19068.pdf#page=52) · fhwa.dot.gov

The example is synthetic. The comparison is an editorial application of the cited material.
