# Hospital stays and episode boundaries

Status: candidate anchor entry

## Orientation

An episode groups events under an explicit boundary rule. A transfer can create a second facility record while the episode continues. The anchor, transfer evidence and rule for ending the episode determine how many episodes appear in a report.

**When do separate hospital records describe one continuous episode?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `episode-anchor` | Which event opens the episode? | first qualifying admission or other index event |
| `facility-stay` | Which part of the episode occurred at this facility? | interval assigned to one facility |
| `linked-transfer` | What evidence joins consecutive stays? | documented movement to another facility |
| `episode-boundary` | Which event closes the grouped spell? | gap and disposition rules |
| `episode-attribution` | Which organization receives the episode in this report? | assignment of a grouped episode to an organization |

## Root factorization

```text
hospital-care-episode
  := first qualifying admission or other index event
   x interval assigned to one facility
   x documented movement to another facility
   x gap and disposition rules
   x assignment of a grouped episode to an organization
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| A new facility stay and a new episode | an admission at a second site | Read the transfer disposition and grouping rule before assigning a new index event. |

## Dependencies and stopping boundary

A handoff transfers information or responsibility. Episode construction decides how to represent connected records for an analysis. It can span several handoffs.

## Selection procedure

**Worked example** · A hospital transfers one person to another on Monday. The receiving hospital records a new admission that day.

A rule joining documented same-day transfers counts two facility stays within one episode. Preserve both dates and destinations.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Admission summary | Retain facility stays underneath the grouped episode identifier. |

## Failure signs

Every new facility identifier starts a new episode even under a transfer-grouping rule.

## Cross-references

- [Care referral and continuity handoff](care-handoff.md)
- [Care, Health Service, Provider, Recipient, Pathway, and Continuity](care-health-service-provider-recipient-pathway-continuity.md)
- [Index discharge and unplanned readmission](hospital-readmission.md)

## Sources and provenance

- [CMS, methods for hospital-based episode measures](https://www.cms.gov/medicare/quality-initiatives-patient-assessment-instruments/hospital-value-based-purchasing/downloads/hospital-based-episode-measures-supplemental-documentation.pdf#page=19) · www.cms.gov
- [CMS, hospital-wide readmissions measure information](https://www.cms.gov/files/document/2015-measure-information-form-aco8-hospital-wide-readmissions-pdf.pdf#page=5) · www.cms.gov

The example is synthetic. The choice of distinctions and their application are editorial.
