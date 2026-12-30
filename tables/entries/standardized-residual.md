# Standardized departures and a moving reference

Status: candidate anchor entry

## Orientation

Subtract a stated center and divide by a positive spread measured in the same units. A classical z score uses a mean and standard deviation. A resistant rule can instead use a median and a suitably scaled MAD. The reference group, inclusion of the candidate and distributional shape affect interpretation. A score alone is not an error probability.

**How unusual is a gap of five units?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `score-reference` | Which earlier or peer observations define normal here? | comparison set |
| `score-center` | What value is subtracted? | location convention |
| `score-scale` | Which positive spread supplies the denominator? | scale convention |
| `signed-distance` | On which side and how many scale units away is the value? | dimensionless score |
| `flag-policy` | Which departures lead to review? | one-sided or two-sided rule |

## Root factorization

```text
standardized-residual
  := comparison set
   x location convention
   x scale convention
   x dimensionless score
   x one-sided or two-sided rule
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Raw gap and standardized gap | distance from a reference | Compare the same five-unit difference against a spread of one and of ten. |

## Dependencies and stopping boundary

Outlier rules may mask extremes when several enter the reference together. Check a zero scale and avoid applying normal tail probabilities automatically.

## Selection procedure

**Worked example** · An instrument reads 55 against an earlier mean of 50. The reference standard deviation is 2.5 units.

The standardized distance is positive two. Under a rule requiring more than two it sits exactly on the boundary. Declare the equality rule.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Z score formula | Specify the reference period and the boundary that turns distance into an alert. |

## Failure signs

A monitor recomputes its spread including the spike and then declares that the spike was ordinary.

## Cross-references

- [Distribution, Shape, Skewness, Tail, Outlier, and Extreme Value](distribution-shape-skewness-tail-outlier-extreme-value.md)
- [Residual patterns and model adequacy](residual-structure.md)
- [Mean, Median, Quantile, Variance, Standard Deviation, Standard Error, and Confidence Interval](statistical-summary-interval.md)
- [Online outliers and the one-step forecast error](online-anomaly-score.md)

## Sources and provenance

- [NIST, detection of outliers](https://www.itl.nist.gov/div898/handbook/eda/section3/eda35h.htm) · www.itl.nist.gov
- [NIST, measures of scale](https://www.itl.nist.gov/div898/handbook/eda/section3/eda356.htm) · www.itl.nist.gov

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
