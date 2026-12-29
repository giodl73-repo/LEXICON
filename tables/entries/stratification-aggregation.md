# Stratification and aggregation

Status: candidate anchor entry

## Orientation

Stratification compares results within groups defined by a chosen variable. Aggregation combines them with weights. A change of composition can reverse the ordering seen inside every stratum, making the target mix part of the question.

**When does combining strata change the conclusion?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `stratifying-variable` | Which characteristic defines the subgroups? | grouping rule and timing |
| `stratum-contrast` | What does the comparison show inside each group? | comparable outcomes within one group |
| `mixture-weight` | How much influence does each group have in the total? | group size or specified share |
| `crude-aggregate` | What is observed using each population's own mix? | combined numerator and denominator |
| `standardized-contrast` | What difference remains under the same mix? | common reference weights |

## Root factorization

```text
stratification-aggregation
  := grouping rule and timing
   x comparable outcomes within one group
   x group size or specified share
   x combined numerator and denominator
   x common reference weights
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Observed mix and common mix | average of subgroup results | Recompute both alternatives with the same nonnegative weights summing to one. |

## Dependencies and stopping boundary

Summary statistics describe a result. This analysis decomposes it by subgroup and weight. Whether conditioning supports a causal interpretation depends on the design.

## Selection procedure

**Worked example** · Team A finishes 9 of 10 easy jobs and 36 of 90 hard ones. Team B finishes 72 of 90 easy jobs and 3 of 10 hard ones. A leads within both groups. B leads 75 to 45 overall.

With equal weights the completion rates are 65% for A and 55% for B. Specify the target workload before selecting an aggregate.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Group average | Separate changes in weights from changes within groups. |

## Failure signs

A ranking under one mixture is taken to hold inside every group.

## Cross-references

- [Mean, Median, Quantile, Variance, Standard Deviation, Standard Error, and Confidence Interval](statistical-summary-interval.md)
- [Distribution, Shape, Skewness, Tail, Outlier, and Extreme Value](distribution-shape-skewness-tail-outlier-extreme-value.md)

## Sources and provenance

- [Simpson’s Paradox](https://plato.stanford.edu/entries/paradox-simpson/) · plato.stanford.edu
- [Judea Pearl, Understanding Simpson’s Paradox](https://ftp.cs.ucla.edu/pub/stat_ser/r414.pdf#page=1) · ftp.cs.ucla.edu

The example is synthetic. The comparison is an editorial application of the cited material.
