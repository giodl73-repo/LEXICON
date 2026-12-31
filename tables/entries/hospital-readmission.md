# Index discharge and unplanned readmission

Status: candidate anchor entry

## Orientation

A readmission measure links a later admission to an eligible index stay under a time window. A return for planned care, a transfer and an unplanned inpatient return may receive different treatment. Qualification is distinct from a judgment about preventability.

**Does the return qualify as a readmission in this report?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `index-hospitalization` | Which original stay contributes the index event? | stay whose discharge starts observation |
| `readmission-window` | How far forward does the measure look? | days following the eligible discharge |
| `inpatient-return` | Did the person enter inpatient care again? | later qualifying admission for the same person |
| `planned-return-exclusion` | Does this return qualify as planned under the measure? | scheduled event excluded by the rule |
| `readmission-attribution` | Which earlier event receives the count? | relationship to the indexed episode and reporting site |

## Root factorization

```text
hospital-readmission
  := stay whose discharge starts observation
   x days following the eligible discharge
   x later qualifying admission for the same person
   x scheduled event excluded by the rule
   x relationship to the indexed episode and reporting site
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| A return visit and a readmission | contact with a hospital after discharge | Check inpatient status, elapsed time and the applicable planned-return rule. |

## Dependencies and stopping boundary

An outcome can be defined by an administrative event. That event alone supplies no judgment about quality of care or an individual's recovery.

## Selection procedure

**Worked example** · A person visits an outpatient department on day three and has an unplanned admission on day ten.

Under a thirty-day inpatient rule, only the second contact contributes a readmission. Both belong in the visit history.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Return register | Label the index discharge and separate excluded returns before aggregation. |

## Failure signs

All returns are labeled preventable readmissions.

## Cross-references

- [Care, Health Service, Provider, Recipient, Pathway, and Continuity](care-health-service-provider-recipient-pathway-continuity.md)
- [Clinical Outcome, Response, Recovery, Remission, and Quality of Life](clinical-outcome-response-recovery-remission-quality-of-life.md)
- [Hospital stays and episode boundaries](hospital-care-episode.md)

## Sources and provenance

- [CMS, Hospital Readmissions Reduction Program](https://www.cms.gov/medicare/quality/value-based-programs/hospital-readmissions) · www.cms.gov
- [CMS, hospital-wide all-condition readmission measure](https://www.cms.gov/Medicare/Quality-Initiatives-Patient-Assessment-Instruments/MMS/downloads/MMSHospital-WideAll-ConditionReadmissionRate.pdf#page=10) · www.cms.gov

The example is synthetic. The choice of distinctions and their application are editorial.
