# Attendance rates and eligible school time

Status: candidate anchor entry

## Orientation

An attendance rate relates credited attendance to time a learner or group was expected to attend. Define the unit, membership period, closures and treatment of partial days. A schoolwide rate can mask different patterns of absence among learners.

**What share of expected school time was attended?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `expected-attendance` | When was attendance expected? | eligible time in the denominator |
| `attendance-credit` | What evidence qualifies as presence? | time recognized as attended |
| `partial-session` | How is a shortened attendance recorded? | part of a scheduled day or period |
| `absence-rule` | Which absences count under this report? | handling of missed eligible time |
| `attendance-aggregation` | Are days or individual rates being averaged? | method of combining learners and periods |

## Root factorization

```text
attendance-rate
  := eligible time in the denominator
   x time recognized as attended
   x part of a scheduled day or period
   x handling of missed eligible time
   x method of combining learners and periods
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Attendance rate and chronic absence share | indicators built from attendance records | One summarizes time. The other counts people crossing an absence threshold. |

## Dependencies and stopping boundary

Participation can involve active contribution. An attendance credit records presence under a rule. It cannot establish engagement in the lesson.

## Selection procedure

**Worked example** · A learner attends eight of nine eligible sessions during a ten-session schedule with one closure.

Use nine eligible sessions as the denominator under a rule removing closures.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Daily register | Test how a closure and a late arrival enter the numerator and denominator. |

## Failure signs

The attendance rate falls when the calendar gains a holiday that nobody was expected to attend.

## Cross-references

- [Cardinality, Ordinality, Rank, Index, Relationship Cardinality, and Ordinal Scale Value](cardinality-ordinality-rank-index-relationship-cardinality-ordinal-scale-value.md)
- [Function, Impairment, Activity Limitation, Disability, and Participation](function-impairment-activity-limitation-disability-participation.md)
- [Information, Data, Record, Schema, Signal, and Noise](information-data-signal-noise.md)
- [Graduation in an adjusted entry cohort](cohort-graduation.md)

## Sources and provenance

- [NCES, Common Core of Data, FY 2019 definitions](https://nces.ed.gov/ccd/pdf/2021306_FY19F33_Documentation.pdf#page=43) · nces.ed.gov
- [Supporting Student Attendance and Engagement](https://www.ed.gov/teaching-and-administration/supporting-students/seac/supporting-student-attendance-and-engagement) · www.ed.gov
- [Using Data and Evidence to Tackle Chronic Absence](https://ies.ed.gov/learn/blog/using-data-and-evidence-tackle-chronic-absence) · ies.ed.gov

The example is synthetic. The choice of distinctions and their application are editorial.
