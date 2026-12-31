# Reported incidents and underlying event frequency

Status: candidate anchor entry

## Orientation

An event must be noticed, recognized as reportable and submitted before it appears in a voluntary reporting file. One event can also have several reports. Changes in awareness or reporting access can alter counts independently of underlying frequency.

**Did more events occur or did more of them enter the reporting system?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `incident-occurrence` | Which underlying event is being counted? | event under the review definition |
| `event-recognition` | Which occurrences became visible as reportable events? | observation and classification by a witness |
| `report-submission` | Who could submit under each process? | decision and opportunity to file a report |
| `report-consolidation` | How many distinct reported events remain? | records assigned to a shared incident |
| `reporting-denominator` | Which activity total scales the reported count? | exposure opportunities covered by the series |

## Root factorization

```text
incident-reporting-rate
  := event under the review definition
   x observation and classification by a witness
   x decision and opportunity to file a report
   x records assigned to a shared incident
   x exposure opportunities covered by the series
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| A rise in reports and a rise in events | more entries in the file | Check changes in reporting routes and recognition alongside an independent source of event evidence. |

## Dependencies and stopping boundary

An incident is something that happens. A reporting rate also reflects how events enter a register. It is a limited proxy for event frequency.

## Selection procedure

**Worked example** · A form becomes easier to access and reports rise from 20 to 30 for equal activity counts. Several submissions refer to the same occurrence.

Consolidate repeated reports and examine independent evidence before attributing the change to more events.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Incident trend | Keep reporting changes and the exposure denominator visible beside the line. |

## Failure signs

An increase following a reporting campaign is treated as proof that the service deteriorated.

## Cross-references

- [Fault, Defect, Error, Failure, Incident, and Outage](fault-defect-error-failure-incident-outage.md)
- [Measurement proxy and construct validity](proxy-construct-validity.md)
- [Facility reporting completeness and true zeroes](facility-reporting-completeness.md)

## Sources and provenance

- [Reporting Patient Safety Events](https://psnet.ahrq.gov/primer/reporting-patient-safety-events) · psnet.ahrq.gov
- [AHRQ PSNet, interpreting harm scores in event reports](https://psnet.ahrq.gov/issue/accuracy-harm-scores-entered-event-reporting-system) · psnet.ahrq.gov

The example is synthetic. The choice of distinctions and their application are editorial.
