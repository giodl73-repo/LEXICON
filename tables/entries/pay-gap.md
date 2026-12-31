# Pay gaps, populations and reference groups

Status: candidate anchor entry

## Orientation

A pay gap compares summaries of earnings for defined groups. Identify the population, the pay measure, the statistic and the group used as a reference. A raw comparison and a model-based comparison adjusted for selected characteristics answer different questions.

**What does the reported earnings gap compare?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `pay-comparison-groups` | Who is in each group? | populations whose earnings are summarized |
| `earnings-statistic` | Are these means, medians or other quantities? | summary used for each group |
| `pay-gap-reference` | Relative to which figure is the difference expressed? | group or amount used as the base |
| `adjustment-variables` | Which differences does the analysis hold fixed? | features accounted for in a model |
| `unexplained-component` | What interpretation does the model permit? | remaining model-based difference |

## Root factorization

```text
pay-gap
  := populations whose earnings are summarized
   x summary used for each group
   x group or amount used as the base
   x features accounted for in a model
   x remaining model-based difference
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Descriptive gap and causal account | group differences in pay | Trace the comparison design before assigning a cause to the difference. |

## Dependencies and stopping boundary

A distribution describes the range of earnings within a group. A pay gap compares selected summaries. The same gap can coexist with very different spreads and job mixes.

## Selection procedure

**Worked example** · Group A has median hourly earnings of 20 and group B has 18.

B is 10 percent below A on an A base. A is about 11.1 percent above B on a B base.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Statistical release | State the reference group and statistic in the sentence containing the percentage. |

## Failure signs

A mean hourly difference and a median monthly difference are presented as one time series.

## Cross-references

- [Distribution, Shape, Skewness, Tail, Outlier, and Extreme Value](distribution-shape-skewness-tail-outlier-extreme-value.md)
- [Mean, Median, Quantile, Variance, Standard Deviation, Standard Error, and Confidence Interval](statistical-summary-interval.md)
- [Population, Sample, Estimand, Estimate, and Generalization](sampling-generalization.md)
- [Hourly earnings and the denominator of time](hourly-earnings.md)

## Sources and provenance

- [Eurostat, unadjusted gender pay gap](https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Glossary%3AGender_pay_gap_%28GPG%29) · ec.europa.eu
- [OECD, gender wage gap](https://www.oecd.org/en/data/indicators/gender-wage-gap.html) · www.oecd.org
- [Pay reporting for gender equality: Reporting Gender Pay Gaps in OECD Countries](https://www.oecd.org/en/publications/reporting-gender-pay-gaps-in-oecd-countries_ea13aa68-en/full-report/component-4.html) · www.oecd.org

The example is synthetic. The choice of distinctions and their application are editorial.
