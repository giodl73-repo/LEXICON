# School enrollment and the census date

Status: candidate anchor entry

## Orientation

Enrollment can describe a registration event or membership at a stated point. A snapshot and a count of everyone served during a term answer different questions. Specify the school, unit and handling of transfers or simultaneous registrations.

**Which learners are on the roll for this count?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `enrollment-event` | What records admission to the roll? | entry onto an official roll |
| `membership-date` | On which day must membership hold? | reference point for a snapshot |
| `enrollment-span` | When did the learner enter and leave? | interval of recorded membership |
| `duplicate-enrollment` | How are concurrent registrations treated? | membership in more than one record |
| `enrollment-headcount` | How many people remain after reconciliation? | distinct learners satisfying the rule |

## Root factorization

```text
school-enrollment
  := entry onto an official roll
   x reference point for a snapshot
   x interval of recorded membership
   x membership in more than one record
   x distinct learners satisfying the rule
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Term reach and snapshot count | measures of school participation | Check whether the count includes everyone enrolled at any point or only those on a specific day. |

## Dependencies and stopping boundary

Set membership supplies a formal relation. Enrollment assigns it to a school and time. Membership by itself records no attendance.

## Selection procedure

**Worked example** · A learner joins in September and moves in November. Another joins in December.

Both can appear in the autumn term total while only one appears in an October snapshot.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Census return | Reconstruct a membership interval before counting the person. |

## Failure signs

A midyear transfer is counted twice in a district total built by adding school lists.

## Cross-references

- [Mathematical Set, Collection, Membership, Relation, Function, and Structure](mathematical-set-collection-membership-relation-function-structure.md)
- [Information, Data, Record, Schema, Signal, and Noise](information-data-signal-noise.md)
- [Cardinality, Ordinality, Rank, Index, Relationship Cardinality, and Ordinal Scale Value](cardinality-ordinality-rank-index-relationship-cardinality-ordinal-scale-value.md)
- [Attendance rates and eligible school time](attendance-rate.md)

## Sources and provenance

- [NCES, Common Core of Data, FY 2019 definitions](https://nces.ed.gov/ccd/pdf/2021306_FY19F33_Documentation.pdf#page=43) · nces.ed.gov
- [NCES, Common Core of Data, student membership definition](https://nces.ed.gov/pubs2024//2024309.pdf#page=52) · nces.ed.gov

The example is synthetic. The choice of distinctions and their application are editorial.
