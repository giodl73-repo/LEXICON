# Attributing a service population to a provider

Status: candidate anchor entry

## Orientation

A reporting program can assign people to a provider using enrollment, a declared choice or a rule based on qualifying services during a stated window. A plurality rule selects the largest qualifying share, which can be less than half. Identify the weighting basis, tie rule and exclusions before comparing providers. Actual program rules vary by year.

**Which organization gets credit when a person visits several clinics?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `candidate-providers` | Which organizations can receive this assignment? | eligible provider set |
| `qualifying-contact` | Which encounters count under this program? | included service types |
| `attribution-weight` | Does the rule count visits, charges or another measure? | basis for ranking |
| `attribution-window` | Which dates supply the contacts? | assignment interval |
| `attribution-tie` | How are equal leading totals resolved? | tie or unassigned rule |

## Root factorization

```text
provider-attribution
  := eligible provider set
   x included service types
   x basis for ranking
   x assignment interval
   x tie or unassigned rule
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Attribution and care handoff | a provider is linked to a person | Check whether a reporting convention assigns the record or a care team accepted responsibility for a real task. |

## Dependencies and stopping boundary

The illustration uses a hypothetical reporting rule. Consult the named program’s dated specification for an actual assignment. An attribution does not imply exclusive care.

## Selection procedure

**Worked example** · Three clinics recorded four, three and three qualifying visits for a person. A local report assigns the person by visit plurality.

The first clinic leads with four of ten. A rule requiring an absolute majority would assign nobody. A charge-weighted rule could choose a different clinic.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Provider counts | Expose the assignment decision that changes a performance denominator. |

## Failure signs

A comparison silently switches from number of visits to billed amounts.

## Cross-references

- [Care referral and continuity handoff](care-handoff.md)
- [Outpatient visits, people and service lines](outpatient-encounter.md)
- [Quality measure exclusions and exceptions](quality-measure-denominator.md)
- [Run charts and a sustained change in service](service-run-chart.md)

## Sources and provenance

- [CMS, shared savings assignment methodology, version 4](https://www.cms.gov/medicare/medicare-fee-for-service-payment/sharedsavingsprogram/downloads/shared-savings-losses-assignment-spec-v4.pdf) · www.cms.gov
- [MedPAC, accountable care organization payment systems, 2024](https://www.medpac.gov/wp-content/uploads/2024/10/MedPAC_Payment_Basics_24_ACOs_FINAL_SEC.pdf) · www.medpac.gov

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
