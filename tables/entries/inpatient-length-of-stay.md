# Length of stay and discharge cohorts

Status: candidate anchor entry

## Orientation

Length of stay depends on admission and discharge dates and a rule for counting days. A discharge-based average uses completed stays in a specified cohort. A period census can include days belonging to stays that remain open.

**Which stays and days determine the reported average length of stay?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `admission-boundary` | Which admission starts this stay? | event and date opening the stay |
| `discharge-boundary` | Which departure closes this stay? | event and date ending the stay |
| `stay-day-convention` | How is a same-day stay represented? | elapsed nights or other day-count rule |
| `discharge-denominator` | Which stays contribute to the average? | qualifying stays ending during the period |
| `mean-stay-length` | What is the average under the stated convention? | total days attributed to those stays per discharge |

## Root factorization

```text
inpatient-length-of-stay
  := event and date opening the stay
   x event and date ending the stay
   x elapsed nights or other day-count rule
   x qualifying stays ending during the period
   x total days attributed to those stays per discharge
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Days of care this month and days belonging to this month's discharges | inpatient days appearing in the same report | Follow each discharged stay back to admission and test for days outside the reporting month. |

## Dependencies and stopping boundary

Duration measures elapsed time. A discharge-based average additionally selects completed stays and aligns their full durations with the denominator.

## Selection procedure

**Worked example** · A stay begins on March 29 and ends on April 2. The service counts elapsed nights and groups by discharge month.

All four nights belong to this stay in April's discharge-based calculation. A calendar occupancy ledger distributes the nights across months.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Monthly activity return | Give the qualifying discharge count and the associated duration sum. |

## Failure signs

Days in the building during April are divided by April discharges without checking the cohort.

## Cross-references

- [Instant, Duration, Interval, Deadline, and Schedule](temporal-organization.md)
- [Mean, Median, Quantile, Variance, Standard Deviation, Standard Error, and Confidence Interval](statistical-summary-interval.md)
- [Ongoing and completed waiting intervals](waiting-list-snapshot.md)

## Sources and provenance

- [Average length of stay - Health, United States](https://www.cdc.gov/nchs/hus/sources-definitions/average-length-of-stay.htm) · www.cdc.gov
- [Healthcare System Use — NCHS Data Query System — CDC](https://www.cdc.gov/nchs/dqs/topics/healthcare-use.html) · www.cdc.gov

The example is synthetic. The choice of distinctions and their application are editorial.
