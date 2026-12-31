# Record deduplication and the unit to preserve

Status: candidate anchor entry

## Orientation

Deduplication identifies multiple records representing the same target unit and decides how to represent that unit in an output. A person, a visit and a transaction have different identity conditions. Preserve the origin of merged information and an account of uncertain decisions.

**Which records repeat one unit and which document distinct events?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `duplicate-target` | What should be unique in the output? | entity or event to represent once |
| `candidate-duplicate` | What makes these records candidates? | records proposed for joint examination |
| `duplicate-decision` | Do both rows represent the same occurrence? | evidence for treating the candidates as one unit |
| `survivor-rule` | Which information enters the resulting record? | basis for selecting or combining conflicting fields |
| `merge-history` | Can the consolidation be explained and reviewed? | retained account of source rows and decisions |

## Root factorization

```text
record-deduplication
  := entity or event to represent once
   x records proposed for joint examination
   x evidence for treating the candidates as one unit
   x basis for selecting or combining conflicting fields
   x retained account of source rows and decisions
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Duplicate and repeat visit | multiple rows connected to the same person | Identify whether the output counts people or occasions before combining their rows. |

## Dependencies and stopping boundary

Linkage quality measures false and missed links. Deduplication also requires a decision about the unit preserved and how conflicting records are reconciled. An uncertain pair deserves review.

## Selection procedure

**Worked example** · A visitor checks in twice on Monday and returns on Tuesday. The second Monday row is a confirmed repeat of the first transaction.

Count one visitor, two visits and three source rows. Preserve the duplicate decision.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Data preparation log | Keep a map from every consolidated row to the observations it represents. |

## Failure signs

The first record for each person is retained in a study intended to count all visits.

## Cross-references

- [Record linkage, false links and missed links](record-linkage-quality.md)
- [Identity, Namespace, Naming, Classification, and Versioning](identity-naming-classification-versioning.md)
- [Information, Data, Record, Schema, Signal, and Noise](information-data-signal-noise.md)
- [Administrative records and their original purpose](administrative-data-purpose.md)

## Sources and provenance

- [UK Office for National Statistics, data linkage and matching policy](https://www.ons.gov.uk/aboutus/transparencyandgovernance/datastrategy/datapolicies/datalinkageandmatchingpolicy) · www.ons.gov.uk
- [US Census Bureau, statistical research on record linkage](https://www2.census.gov/programs-surveys/research/guidance/stat-research/fyp-2018-2022.pdf#page=7) · www2.census.gov
- [Statistics Canada, guidelines for ensuring data quality](https://www150.statcan.gc.ca/n1/pub/12-539-x/2019001/ensuring-assurer-eng.htm) · www150.statcan.gc.ca

The example is synthetic. The choice of distinctions and their application are editorial.
