# People and pathways on a waiting list

Status: candidate anchor entry

## Orientation

One person may have several open pathways for different services. A list can count records, active pathways or people with any active pathway. The aggregation level determines what must be linked or deduplicated.

**How many distinct people are represented by the open pathways?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `pathway-identity` | Which records belong to one continuing pathway? | distinct course of care represented in the register |
| `concurrent-waits` | How many people have overlapping waits? | multiple active requests for the same person |
| `person-linkage` | Which pathways belong to the same person? | stable relationship of pathways to individuals |
| `distinct-waiter-count` | How many individuals are waiting at this cutoff? | people with at least one open pathway |
| `service-overlap` | How much would summing local counts duplicate? | people represented in more than one service |

## Root factorization

```text
waiting-pathway-count
  := distinct course of care represented in the register
   x multiple active requests for the same person
   x stable relationship of pathways to individuals
   x people with at least one open pathway
   x people represented in more than one service
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Two waiting records and two people waiting | two active entries | Check whether the entries concern separate requests for the same individual. |

## Dependencies and stopping boundary

Census duplication counts repeated inclusion of an intended unit. Here several pathways may each be legitimate while sharing one person.

## Selection procedure

**Worked example** · One person has two active requests in different services. Another has one. All three are open on Friday.

Report three pathways and two people across the services. Preserve both requests for the first person.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Service totals | Report both active pathways and people when linkage permits. |

## Failure signs

The sum of distinct people within services becomes a system-wide distinct count.

## Cross-references

- [Census enumeration and coverage](census-coverage.md)
- [Care, Health Service, Provider, Recipient, Pathway, and Continuity](care-health-service-provider-recipient-pathway-continuity.md)
- [Record linkage, false links and missed links](record-linkage-quality.md)

## Sources and provenance

- [NHS England, consultant-led referral to treatment statistics](https://www.england.nhs.uk/statistics/statistical-work-areas/rtt-waiting-times/rtt-data-2026-27/) · www.england.nhs.uk
- [NHS England, definitions and methods for waiting times](https://www.england.nhs.uk/statistics/statistical-work-areas/rtt-waiting-times/rtt-statistics-user-guidance/) · www.england.nhs.uk
- [CDC, patient-level deduplication practices](https://www.cdc.gov/iis/media/pdfs/2025/02/De-Duplication_Best_Practices_Report.pdf#page=27) · www.cdc.gov

The example is synthetic. The choice of distinctions and their application are editorial.
