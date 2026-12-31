# Outpatient visits, people and service lines

Status: candidate anchor entry

## Orientation

A visit is an encounter under a reporting definition. It may include several recorded services. A person can make several visits in a period. Counts of lines, visits and unique service users answer different questions.

**What constitutes one visit in a service activity report?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `ambulatory-encounter` | Which interaction counts as a visit? | qualifying interaction with the outpatient service |
| `service-line` | Which lines belong to the same visit? | component activity recorded within an encounter |
| `encounter-grouping` | Where is the boundary between two visits? | rule linking related records into a visit |
| `unique-service-user` | How many people received any counted service? | individual represented once during a period |
| `visit-frequency` | How often did members of the named group attend? | encounters per observed user or population |

## Root factorization

```text
outpatient-encounter
  := qualifying interaction with the outpatient service
   x component activity recorded within an encounter
   x rule linking related records into a visit
   x individual represented once during a period
   x encounters per observed user or population
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| More visits and more people served | a larger activity total | Group service lines into encounters and encounters into people before interpreting growth. |

## Dependencies and stopping boundary

Care recipients identify people. A visit count constructs events from records and can credit the same person on several occasions.

## Selection procedure

**Worked example** · A person visits twice. Each visit generates a registration line and two service lines.

The ledger has six rows, two visits and one user. Count each at its intended level.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Activity report | Publish the encounter definition and show the service-line reconciliation. |

## Failure signs

Each billable component is counted as an additional visit.

## Cross-references

- [Care, Health Service, Provider, Recipient, Pathway, and Continuity](care-health-service-provider-recipient-pathway-continuity.md)
- [Census enumeration and coverage](census-coverage.md)
- [Booked slots, attendance and cancellation](appointment-disposition.md)

## Sources and provenance

- [Outpatient visit - Health, United States](https://www.cdc.gov/nchs/hus/sources-definitions/outpatient-visit.htm) · www.cdc.gov
- [Emergency department visit - Health, United States](https://www.cdc.gov/nchs/hus/sources-definitions/emergency-department-visit.htm) · www.cdc.gov
- [Healthcare System Use — NCHS Data Query System — CDC](https://www.cdc.gov/nchs/dqs/topics/healthcare-use.html) · www.cdc.gov

The example is synthetic. The choice of distinctions and their application are editorial.
