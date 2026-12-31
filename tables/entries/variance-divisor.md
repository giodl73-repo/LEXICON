# Why sample variance uses one fewer degree of freedom

Status: candidate anchor entry

## Orientation

Variance squares the distances from a mean so opposite deviations cannot cancel. For a complete finite list, average those squares over all n values. For the usual unbiased estimator of population variance from independent identically distributed observations with finite variance, divide by n minus one. Estimating the mean from those data ties the deviations together.

**Why do two calculators give different variances for the same three numbers?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `deviation-balance` | What sum must deviations from the sample mean have? | zero-sum constraint |
| `squared-distance-total` | How far apart are the observations in squared units? | sum of squared deviations |
| `descriptive-divisor` | Is the observed list the entire object of description? | division by list length |
| `degrees-of-freedom` | After fitting a mean, how many deviations can vary freely? | one fewer than the count |
| `variance-estimand` | Is an underlying population variance the target? | target of the sample correction |

## Root factorization

```text
variance-divisor
  := zero-sum constraint
   x sum of squared deviations
   x division by list length
   x one fewer than the count
   x target of the sample correction
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Describing a list and estimating beyond it | the same squared differences | Identify whether the mean was fitted to a sample and what the denominator is meant to estimate. |

## Dependencies and stopping boundary

The general summary entry identifies variance and standard deviation. This correction concerns variance with a fitted mean. The square root is not thereby an unbiased estimate of population standard deviation.

## Selection procedure

**Worked example** · The readings 2, 4 and 6 seconds have mean 4. The deviations are minus 2, zero and 2. Their squares sum to 8.

Divide by 3 for the list variance of eight thirds in squared seconds. Divide by 2 for the usual sample estimate of 4 squared seconds. Once two deviations are set, the third is forced.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Calculator menu | Explain both the arithmetic and the inferential choice behind the divisor. |

## Failure signs

A report silently changes the divisor between sites with different sample sizes.

## Cross-references

- [Mean, Median, Quantile, Variance, Standard Deviation, Standard Error, and Confidence Interval](statistical-summary-interval.md)
- [Population, Sample, Estimand, Estimate, and Generalization](sampling-generalization.md)
- [Quantity Value, Numerical Value, Unit, Dimension, and Conversion](quantity-value-unit-conversion.md)
- [Median absolute deviation and resistant spread](median-absolute-deviation.md)

## Sources and provenance

- [Penn State, summarizing quantitative data](https://online.stat.psu.edu/stat500/Lesson01) · online.stat.psu.edu
- [Penn State, mathematical expectation](https://online.stat.psu.edu/stat414/Lesson08) · online.stat.psu.edu
- [NIST, measures of scale](https://www.itl.nist.gov/div898/handbook/eda/section3/eda356.htm) · www.itl.nist.gov

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
