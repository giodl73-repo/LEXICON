# Records schedules, retention and disposition

Status: candidate anchor entry

## Orientation

A records schedule associates a defined series with an event, a period of retention and a disposition. Creation, closure and supersession can be different triggers. A scheduled date alone is insufficient evidence that an action occurred or that all conditions for it were met.

**Which records schedule applies, and when does its retention period begin?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `record-series` | Which schedule item covers these records? | set of records governed by the same rule |
| `retention-trigger` | What event starts the retention clock? | event starting the period |
| `retention-interval` | How long is the record retained under the schedule? | required span after the trigger |
| `scheduled-disposition` | What outcome does the schedule describe? | specified transfer or other authorized outcome |
| `disposition-evidence` | What shows that the scheduled action actually took place? | documentation of review and completed action |

## Root factorization

```text
records-disposition
  := set of records governed by the same rule
   x event starting the period
   x required span after the trigger
   x specified transfer or other authorized outcome
   x documentation of review and completed action
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| A scheduled transfer and a completed transfer | a date in the records calendar | Look for receipt and custody evidence from the destination as well as the schedule. |

## Dependencies and stopping boundary

Provenance traces origin and custody. A schedule identifies the applicable series and planned eventual action. It does not itself document a custody change.

## Selection procedure

**Worked example** · A file opens in 2020 and closes in 2023. A fictional schedule calls for transfer five years after closure.

The nominal transfer year is 2028 under that convention. A receipt is needed before marking the transfer complete.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Archives calendar | Link the schedule item, triggering event and actual transfer receipt. |

## Failure signs

A calculated due date is presented as proof that an archive received the records.

## Cross-references

- [Archive custody and archival provenance](archival-provenance.md)
- [Access copy and preservation surrogate](preservation-surrogate.md)
- [Record linkage, false links and missed links](record-linkage-quality.md)

## Sources and provenance

- [National Archives, preparing disposition instructions](https://www.archives.gov/records-mgmt/scheduling/instructions) · www.archives.gov
- [National Archives, scheduling records](https://www.archives.gov/records-mgmt/scheduling/sch-records) · www.archives.gov

The example is synthetic. The choice of distinctions and their application are editorial.
