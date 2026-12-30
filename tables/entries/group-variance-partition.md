# Within-group and between-group variation

Status: candidate anchor entry

## Orientation

Compare the measured distributions within categories. For differences in means, split total squared deviations into variation within groups and group-size-weighted variation of the group means around the grand mean. In a one-way analysis the between share is eta squared when the total is positive. With two groups, a zero-one indicator also permits a point-biserial correlation. Arbitrary numbering of several groups imposes an order.

**How can I relate an unordered category to a numerical measurement?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `nominal-partition` | Which category assigns each observation to one group? | unordered grouping variable |
| `within-group-squares` | How far are values from their own group means? | residual variation |
| `between-group-squares` | How far are group means from the overall mean after weighting by size? | group component |
| `eta-squared-share` | What fraction of total squared variation lies between groups? | descriptive effect size |
| `indicator-correlation` | Is there a meaningful two-group indicator and a quantitative value? | point-biserial comparison |

## Root factorization

```text
group-variance-partition
  := unordered grouping variable
   x residual variation
   x group component
   x descriptive effect size
   x point-biserial comparison
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Differences in means and complete separation | groups can be distinguished on average | Inspect within-group variation. A difference of means can coexist with substantial overlap. |

## Dependencies and stopping boundary

A test about population means needs design and distribution assumptions. A descriptive partition cannot establish a causal effect or detect every distributional difference.

## Selection procedure

**Worked example** · The two red readings are 1 and 3. The two blue readings are 5 and 7. Their means are 2 and 6 and the grand mean is 4.

The within total is 4. The between total is 16 because each mean is two units from 4 and represents two readings. The group share is 16 over 20, or 0.8.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Correlation menu | Choose a comparison that preserves unordered categories and shows residual variation. |

## Failure signs

Coding red, blue and green as 1, 2 and 3 gives a correlation that changes when the colors are renumbered.

## Cross-references

- [Stratification and aggregation](stratification-aggregation.md)
- [Mean, Median, Quantile, Variance, Standard Deviation, Standard Error, and Confidence Interval](statistical-summary-interval.md)
- [Factor interaction and conditional effects](factor-interaction.md)
- [Why sample variance uses one fewer degree of freedom](variance-divisor.md)

## Sources and provenance

- [Penn State, analysis of variance](https://online.stat.psu.edu/stat800/Lesson09) · online.stat.psu.edu
- [SciPy, point-biserial correlation](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.pointbiserialr.html) · docs.scipy.org
- [Penn State, introduction to ANOVA](https://online.stat.psu.edu/stat500/Lesson10) · online.stat.psu.edu

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
