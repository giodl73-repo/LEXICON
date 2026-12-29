# School dropout events and status measures

Status: candidate anchor entry

## Orientation

An event measure identifies qualifying departures during an interval. A status measure looks at a defined population at a reference point for enrollment and completion. A school exit can reflect transfer, completion or an unresolved destination.

**Does an exit record establish a dropout under this measure?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `school-exit` | When did the learner leave this roll? | departure from an institution |
| `exit-destination` | Is there evidence of continued schooling? | documented next educational setting |
| `dropout-event` | Which departures qualify during this period? | exit meeting an interval definition |
| `dropout-status` | Who lacks both enrollment and a qualifying completion at the reference point? | current position under a population rule |
| `reentry-record` | How does a later return affect this measure? | subsequent return to education |

## Root factorization

```text
school-dropout
  := departure from an institution
   x documented next educational setting
   x exit meeting an interval definition
   x current position under a population rule
   x subsequent return to education
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Departure and dropout | changes in school membership | Trace continuation and completion before classifying the departure. |

## Dependencies and stopping boundary

A record of absence concerns missed time. Dropout classification uses a defined event or status with specific exclusions. Missing destination data may leave the status unresolved.

## Selection procedure

**Worked example** · A learner leaves the district in April and appears on a receiving school's May roll.

Check the transfer rule before including the departure in a dropout count.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Exit audit | Keep a separate category for files awaiting verification where the reporting rule permits it. |

## Failure signs

An unreturned survey is recoded as a verified departure from all schooling.

## Cross-references

- [Information, Data, Record, Schema, Signal, and Noise](information-data-signal-noise.md)
- [Mathematical Set, Collection, Membership, Relation, Function, and Structure](mathematical-set-collection-membership-relation-function-structure.md)
- [Function, Impairment, Activity Limitation, Disability, and Participation](function-impairment-activity-limitation-disability-participation.md)
- [School enrollment and the census date](school-enrollment.md)

## Sources and provenance

- [NCES, dropout and completion rates, technical notes](https://nces.ed.gov/programs/dropout/technotes.asp) · nces.ed.gov
- [Trends in High School Dropout and Completion Rates in the United States](https://nces.ed.gov/programs/dropout/ind_04.asp) · nces.ed.gov

The example is synthetic. The choice of distinctions and their application are editorial.
