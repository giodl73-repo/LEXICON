# Usual hours and a particular week's hours

Status: candidate anchor entry

## Orientation

Usual hours describe the pattern a respondent normally works over a specified period or under a survey question. A week can depart from that pattern because of leave, extra work or changing schedules. A survey may provide a separate response for varying hours.

**What schedule is typical for this worker and job?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `usual-period` | What span is the respondent considering? | interval used to identify an ordinary pattern |
| `normal-schedule` | What would an ordinary week contain? | regular weekly arrangement |
| `hours-variation` | Is a single usual figure meaningful? | degree of change between weeks |
| `temporary-departure` | Why was the reference week different? | short-lived change to the pattern |
| `usual-job-scope` | Does the answer concern the main job or all jobs? | jobs included in the reported pattern |

## Root factorization

```text
usual-hours
  := interval used to identify an ordinary pattern
   x regular weekly arrangement
   x degree of change between weeks
   x short-lived change to the pattern
   x jobs included in the reported pattern
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Usual hours and arithmetic mean | summaries over several weeks | Check whether the instrument asks for a typical schedule or an average computed from a diary. |

## Dependencies and stopping boundary

A schedule records a plan. Usual hours characterize the pattern worked under a particular instrument. An exceptional week need not change that pattern.

## Selection procedure

**Worked example** · A worker ordinarily works thirty hours and covers an extra shift this week for a total of thirty-six.

Keep the usual figure separate from this week's actual total.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Household interview | Ask about the ordinary arrangement before recording deviations in the reference week. |

## Failure signs

The only holiday week in a quarter is used to classify a person's ordinary schedule.

## Cross-references

- [Labor status and job quality](labor-status-quality.md)
- [Instant, Duration, Interval, Deadline, and Schedule](temporal-organization.md)
- [Mean, Median, Quantile, Variance, Standard Deviation, Standard Error, and Confidence Interval](statistical-summary-interval.md)
- [Paid leave, use and eligibility](paid-leave.md)

## Sources and provenance

- [BLS, Current Population Survey concepts and definitions](https://www.bls.gov/cps/definitions.htm) · www.bls.gov
- [BLS, Handbook of Methods, household survey concepts](https://www.bls.gov/opub/hom/cps/concepts.htm) · www.bls.gov
- [ILOSTAT, wages and working time statistics](https://ilostat.ilo.org/databases/cond/description/) · ilostat.ilo.org

The example is synthetic. The choice of distinctions and their application are editorial.
