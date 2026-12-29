# Facility reporting completeness and true zeroes

Status: candidate anchor entry

## Orientation

A reporting series has expected facilities, periods, indicators and submission dates. Receiving every form can coexist with missing fields. A late report can repair coverage after a cutoff without changing the original timeliness result.

**Did a facility report zero events or send no report?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `expected-facility-report` | Which returns were due? | reporting unit and required period |
| `submission-completeness` | Did every facility send a return? | forms received among forms expected |
| `indicator-completeness` | Which measures were supplied on the submitted forms? | required fields with usable entries |
| `confirmed-event-zero` | Which zeroes reflect reviewed event counts? | explicit absence under an active reporting process |
| `reporting-timeliness` | What was available by the cutoff? | receipt relative to the submission deadline |

## Root factorization

```text
facility-reporting-completeness
  := reporting unit and required period
   x forms received among forms expected
   x required fields with usable entries
   x explicit absence under an active reporting process
   x receipt relative to the submission deadline
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| A zero count and an empty field | no positive value on the screen | Confirm receipt, field completion and the convention for reporting no events. |

## Dependencies and stopping boundary

A missing-value convention defines a code. Reporting completeness links that code to a roster of expected submissions, fields and deadlines.

## Selection procedure

**Worked example** · Nine of ten expected forms arrive on time. Eight contain the named indicator, including one explicit zero.

Report nine timely forms and eight usable indicator returns out of ten expected. Keep the zero in the indicator series.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Facility dashboard | Separate explicit zeroes from absent and late returns. |

## Failure signs

A blank monthly row is converted to zero before reports are reconciled.

## Cross-references

- [Dataset documentation and documentation scope](dataset-documentation.md)
- [Sampling frame and coverage error](frame-coverage.md)
- [Missing data codes and applicable populations](missing-data-codes.md)

## Sources and provenance

- [WHO, desk review of health data quality](https://cdn.who.int/media/docs/default-source/data-quality-pages/2021_-dqa_module-2_desk-review-of-data-quality.pdf#page=34) · cdn.who.int
- [WHO, analysis and use of health facility data, general principles](https://www.who.int/docs/default-source/documents/ddi/facilityanalysis-generalprinciples.pdf?download=true#page=11) · www.who.int
- [WHO, facility data manager checklist](https://cdn.who.int/media/docs/default-source/data-quality-pages/2021_dqa_module-3_site-assessment-framework.pdf#page=86) · cdn.who.int

The example is synthetic. The choice of distinctions and their application are editorial.
