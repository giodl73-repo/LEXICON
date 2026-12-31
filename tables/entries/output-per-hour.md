# Output per hour and labor productivity

Status: candidate anchor entry

## Orientation

A labor productivity ratio relates an output measure to labor hours within the same production boundary. For comparisons over time the numerator often uses a volume measure to separate price changes. Capital, technology and composition can all affect the result.

**How much measured output corresponds to each hour of labor input?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `output-volume` | What output enters the numerator? | quantity or price-adjusted output measure |
| `labor-input-hours` | Which workers and jobs are represented? | hours contributed to the measured production |
| `productivity-scope` | Do numerator and denominator describe the same activity? | match of industry, time and coverage |
| `hourly-productivity` | What is the measured amount per hour? | output divided by matching hours |
| `productivity-change` | What changed in the output and hours components? | difference or growth across comparable periods |

## Root factorization

```text
output-per-hour
  := quantity or price-adjusted output measure
   x hours contributed to the measured production
   x match of industry, time and coverage
   x output divided by matching hours
   x difference or growth across comparable periods
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Output per worker and per hour | ratios describing production and labor | Check the treatment of differences in working time before comparing ratios. |

## Dependencies and stopping boundary

A unit rate supplies the arithmetic. Output per hour adds the required production boundary. A higher ratio cannot on its own identify increased individual effort.

## Selection procedure

**Worked example** · A workshop produces 240 identical parts in sixty labor hours and later 264 in the same hours.

Measured output rises from four to 4.4 parts per hour. The cause might involve equipment or organization.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Industry comparison | Check output coverage and all labor contributions before dividing. |

## Failure signs

An increase in prices with no change in output volume is reported as a productivity gain.

## Cross-references

- [Market, Competition, Production, Labor, Capital, and Finance](market-competition-production-labor-capital-finance.md)
- [Comparative Quantity](comparative-quantity.md)
- [Mean, Median, Quantile, Variance, Standard Deviation, Standard Error, and Confidence Interval](statistical-summary-interval.md)
- [Value added across stages of production](value-added.md)

## Sources and provenance

- [BLS, labor productivity](https://www.bls.gov/k12/productivity-101/content/what-is-productivity/what-is-labor-productivity.htm) · www.bls.gov
- [How is productivity measured? : Labor input : U.S. Bureau of Labor Statistics](https://www.bls.gov/k12/productivity-101/content/how-is-productivity-measured/labor.htm) · www.bls.gov
- [OECD, GDP per hour worked](https://www.oecd.org/en/data/indicators/gdp-per-hour-worked.html) · www.oecd.org

The example is synthetic. The choice of distinctions and their application are editorial.
