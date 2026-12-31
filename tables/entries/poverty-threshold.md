# Poverty thresholds and resource comparisons

Status: candidate anchor entry

## Orientation

A poverty indicator compares specified resources with a threshold for a defined population and period. Some thresholds are tied to a contemporary income distribution. Others are updated from an earlier standard. Treatment of equality and household composition affects classification.

**Which resource measure and line determine this classification?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `poverty-resource-measure` | Which income or consumption definition is used? | resources compared with the line |
| `threshold-population` | Whose incomes set the comparison? | group defining the reference distribution |
| `relative-poverty-line` | What fraction of which summary is used? | threshold linked to a current distribution |
| `poverty-line-update` | How does the line move across periods? | rule for changing the threshold over time |
| `threshold-classification` | Does equality count as being below the threshold? | assignment at or around the line |

## Root factorization

```text
poverty-threshold
  := resources compared with the line
   x group defining the reference distribution
   x threshold linked to a current distribution
   x rule for changing the threshold over time
   x assignment at or around the line
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Line and poverty gap | measures of insufficiency | First determine which observations fall below the line, then measure their distances from it. |

## Dependencies and stopping boundary

Welfare is a broad evaluative concept. A threshold defines a classification under one resource rule. It need not capture deprivation above the line or its severity below it.

## Selection procedure

**Worked example** · A survey places the line at half the median of 200 and counts values strictly below the line.

A value of 100 is on the line. A value of 99 is below it.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Indicator definition | Recompute the boundary and test a case exactly on it. |

## Failure signs

The report changes the reference population for the median while attributing every classification change to household income.

## Cross-references

- [Household and dwelling](household-dwelling.md)
- [Mean, Median, Quantile, Variance, Standard Deviation, Standard Error, and Confidence Interval](statistical-summary-interval.md)
- [Good, Benefit, Welfare, Harm, and Flourishing](good-benefit-welfare-harm-flourishing.md)
- [Equivalised income and household composition](equivalised-income.md)

## Sources and provenance

- [Eurostat, monetary poverty](https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Glossary%3AMonetary_poverty) · ec.europa.eu
- [What is the difference between poverty thresholds and poverty guidelines?](https://www.census.gov/help/topics/faq.difference-between-poverty-thresholds-and-poverty-guidelines.html) · www.census.gov
- [How the Census Bureau Measures Poverty](https://www.census.gov/topics/income-poverty/poverty/guidance/poverty-measures.html) · www.census.gov

The example is synthetic. The choice of distinctions and their application are editorial.
