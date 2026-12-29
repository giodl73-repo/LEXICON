# Hourly earnings and the denominator of time

Status: candidate anchor entry

## Orientation

Hourly earnings may be reported directly or derived by dividing eligible earnings by a specified number of hours. A ratio of totals weights individual rates by hours. An unweighted mean gives each observation equal weight. Compare like periods and coverage.

**Which hours and payments produced this hourly amount?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `included-earnings` | Which payments are counted for the rate? | pay components in the numerator |
| `hours-denominator` | Which hours enter the divisor? | paid, worked or other eligible hours |
| `rate-period-match` | Do the records describe the same interval? | alignment of pay and hours |
| `hourly-rate-derivation` | How is the individual rate calculated? | conversion from earnings and hours |
| `hourly-aggregation` | Does the summary weight workers or hours? | weight given to each observation |

## Root factorization

```text
hourly-earnings
  := pay components in the numerator
   x paid, worked or other eligible hours
   x alignment of pay and hours
   x conversion from earnings and hours
   x weight given to each observation
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Average of rates and rate of totals | summaries in pay per hour | Calculate both when hours differ and identify whose experience each emphasizes. |

## Dependencies and stopping boundary

A weighted mean describes a mathematical operation. Hourly earnings require a pay boundary and compatible hours. A posted wage rate can differ from an observed earnings ratio.

## Selection procedure

**Worked example** · One worker earns 100 for ten hours and another earns 300 for twenty. Their individual rates are 10 and 15.

The unweighted mean is 12.5. Total earnings divided by total hours is about 13.33.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Payroll summary | Match pay and hours at the same job and period before aggregating. |

## Failure signs

The analyst averages branch rates equally while calling the result earnings per hour across all hours.

## Cross-references

- [Market, Competition, Production, Labor, Capital, and Finance](market-competition-production-labor-capital-finance.md)
- [Mean, Median, Quantile, Variance, Standard Deviation, Standard Error, and Confidence Interval](statistical-summary-interval.md)
- [Instant, Duration, Interval, Deadline, and Schedule](temporal-organization.md)
- [Pay gaps, populations and reference groups](pay-gap.md)

## Sources and provenance

- [BLS glossary, earnings and hours](https://www.bls.gov/bls/glossary.htm) · www.bls.gov
- [BLS, Current Employment Statistics questions and answers](https://www.bls.gov/web/empsit/cesfaq.htm) · www.bls.gov
- [ILOSTAT, wages and working time statistics](https://ilostat.ilo.org/databases/cond/description/) · ilostat.ilo.org

The example is synthetic. The choice of distinctions and their application are editorial.
