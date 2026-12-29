# Graduation in an adjusted entry cohort

Status: candidate anchor entry

## Orientation

A cohort graduation rate follows a defined entering group to a deadline. A stated adjustment rule accounts for qualifying transfers and other changes. Count eligible credentials within the window against the adjusted group, with documentation for every removal.

**Which entering students completed within the stated window?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `cohort-entry` | When did the learner first join this cohort? | first qualifying enrollment defining the group |
| `cohort-adjustment` | Which movements change the denominator? | documented addition or removal |
| `completion-window` | Which deadline applies to this entering class? | interval allowed for graduation |
| `qualifying-credential` | Which completion evidence counts? | award accepted for this indicator |
| `cohort-completion-rate` | How many qualifying graduates remain per cohort member? | share of the adjusted group completing on time |

## Root factorization

```text
cohort-graduation
  := first qualifying enrollment defining the group
   x documented addition or removal
   x interval allowed for graduation
   x award accepted for this indicator
   x share of the adjusted group completing on time
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Annual diplomas and cohort graduates | counts of awards | Locate recipients in their entering groups before applying the deadline. |

## Dependencies and stopping boundary

A collection records the people included. Cohort accounting follows their eligibility over time. A learner outside the window can still graduate later.

## Selection procedure

**Worked example** · A cohort begins with 100 learners. Three documented transfers leave and two enter. Ninety of the adjusted group graduate on time.

The rate uses 90 graduates and a denominator of 99 under these rules.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Longitudinal return | Retain the evidence for every adjustment to the starting group. |

## Failure signs

A school divides this year's diplomas by this year's initial enrollments.

## Cross-references

- [Cardinality, Ordinality, Rank, Index, Relationship Cardinality, and Ordinal Scale Value](cardinality-ordinality-rank-index-relationship-cardinality-ordinal-scale-value.md)
- [Mathematical Set, Collection, Membership, Relation, Function, and Structure](mathematical-set-collection-membership-relation-function-structure.md)
- [Information, Data, Record, Schema, Signal, and Noise](information-data-signal-noise.md)
- [School dropout events and status measures](school-dropout.md)

## Sources and provenance

- [Trends in High School Dropout and Completion Rates in the United States](https://nces.ed.gov/programs/dropout/ind_04.asp) · nces.ed.gov
- [NCES, High School Graduation Rates](https://nces.ed.gov/programs/coe/indicator/coi) · nces.ed.gov

The example is synthetic. The choice of distinctions and their application are editorial.
