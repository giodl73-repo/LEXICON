# Hours actually worked and recorded time

Status: candidate anchor entry

## Orientation

Actual hours measure time spent in activities included by a working-time definition during a reference period. They can differ from scheduled, usual and paid hours. Specify how the series treats preparation, downtime, breaks and absence before reconciling records.

**Which intervals count as time spent working in this period?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `actual-work-interval` | When did the person begin and end the activity? | time spent on included activity |
| `related-working-time` | Which additional tasks fall inside the measure? | preparation or support included by the rule |
| `inactive-time-on-duty` | Was the worker available for assigned work? | waiting time covered by a definition |
| `nonwork-interval` | What absence or break occurred? | time excluded despite a scheduled shift |
| `actual-hours-total` | Have overlaps and exclusions been resolved? | sum of eligible intervals |

## Root factorization

```text
hours-actually-worked
  := time spent on included activity
   x preparation or support included by the rule
   x waiting time covered by a definition
   x time excluded despite a scheduled shift
   x sum of eligible intervals
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Hours worked and hours paid | time connected to a job | Locate paid absences and any counted work outside paid hours before comparing totals. |

## Dependencies and stopping boundary

A duration measures an interval. Actual hours select intervals by their relationship to activity. The measure alone says little about output or effort.

## Selection procedure

**Worked example** · A shop credits eight paid hours including two hours of paid leave. The worker spends six hours on counted tasks.

Report six actual hours under a rule excluding the absence and retain eight in the pay record.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Time diary | Build a line for each activity before comparing the sum with a payroll total. |

## Failure signs

Every paid hour becomes a work interval in the series used to measure output per hour.

## Cross-references

- [Labor status and job quality](labor-status-quality.md)
- [Instant, Duration, Interval, Deadline, and Schedule](temporal-organization.md)
- [Market, Competition, Production, Labor, Capital, and Finance](market-competition-production-labor-capital-finance.md)
- [Usual hours and a particular week's hours](usual-hours.md)

## Sources and provenance

- [ILOSTAT, wages and working time statistics](https://ilostat.ilo.org/databases/cond/description/) · ilostat.ilo.org
- [BLS, Current Population Survey concepts and definitions](https://www.bls.gov/cps/definitions.htm) · www.bls.gov
- [BLS, Current Employment Statistics questions and answers](https://www.bls.gov/web/empsit/cesfaq.htm) · www.bls.gov

The example is synthetic. The choice of distinctions and their application are editorial.
