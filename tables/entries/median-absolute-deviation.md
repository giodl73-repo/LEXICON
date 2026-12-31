# Median absolute deviation and resistant spread

Status: candidate anchor entry

## Orientation

Find the median, take each absolute distance from it and take the median of those distances. This raw median absolute deviation, or MAD, resists a few extreme observations. Some software multiplies it by a constant near 1.4826 to estimate a normal population’s standard deviation. Record which convention was used.

**How can I summarize spread when a single extreme reading dominates the standard deviation?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `robust-center` | Which value anchors the distances? | sample median |
| `absolute-distance` | How far is each reading from the median? | unsigned deviation |
| `distance-median` | What is the middle absolute deviation? | unscaled MAD |
| `mad-multiplier` | Is the result adjusted for a reference distribution? | scale factor |
| `zero-mad` | Do enough readings coincide to erase the middle deviation? | degenerate robust scale |

## Root factorization

```text
median-absolute-deviation
  := sample median
   x unsigned deviation
   x unscaled MAD
   x scale factor
   x degenerate robust scale
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Median absolute deviation and mean absolute deviation | distances without signs | Check both the center used to form distances and how those distances are combined. |

## Dependencies and stopping boundary

A raw MAD can be zero for a nonconstant list. A rule dividing by it needs a fallback, especially with rounded data.

## Selection procedure

**Worked example** · For 8, 9, 10, 11 and 500 the center is 10. Distances are 2, 1, 0, 1 and 490.

The middle distance is 1. Changing 500 to 5,000 leaves this value intact. A normal-scaled function can print about 1.48 instead.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Software statistic | Diagnose a disagreement between two robust summaries of identical data. |

## Failure signs

The analyst mistakes the software’s normalizing multiplier for a change in the observations.

## Cross-references

- [Mean, Median, Quantile, Variance, Standard Deviation, Standard Error, and Confidence Interval](statistical-summary-interval.md)
- [Distribution, Shape, Skewness, Tail, Outlier, and Extreme Value](distribution-shape-skewness-tail-outlier-extreme-value.md)
- [Percentile ranks and tied scores](percentile-rank.md)
- [Why sample variance uses one fewer degree of freedom](variance-divisor.md)

## Sources and provenance

- [NIST, measures of scale](https://www.itl.nist.gov/div898/handbook/eda/section3/eda356.htm) · www.itl.nist.gov
- [R reference, median absolute deviation](https://stat.ethz.ch/R-manual/R-devel/RHOME/library/stats/help/mad.html) · stat.ethz.ch

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
