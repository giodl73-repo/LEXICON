# Composite quality measures and component scores

Status: candidate anchor entry

## Orientation

A composite measure combines distinct measures under an aggregation rule. A weighted average can offset weaker performance on one component with stronger performance on another. An all-or-none rule can require every applicable element for a case.

**What can one quality score conceal about its components?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `quality-component` | Which aspect of care does each component represent? | individual indicator included in the score |
| `component-scaling` | What makes the component values comparable? | direction and transformation of the indicators |
| `component-weight` | How much influence does each indicator have? | relative contribution to the result |
| `composite-scoring-rule` | Can a high component offset a low one? | method for combining components or case-level results |
| `missing-component-rule` | What changes when a component is missing? | handling of inapplicable or absent indicators |

## Root factorization

```text
composite-care-measure
  := individual indicator included in the score
   x direction and transformation of the indicators
   x relative contribution to the result
   x method for combining components or case-level results
   x handling of inapplicable or absent indicators
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| An average component score and complete performance for each person | the same set of quality items | Check whether the aggregation combines marginal percentages or requires joint success for each case. |

## Dependencies and stopping boundary

A weighted mean defines one arithmetic operation. A composite specifies the components, their direction, the eligible cases and how absent values affect scoring.

## Selection procedure

**Worked example** · Two indicators each reach 80 of the same 100 people. The two groups of twenty missed people may coincide or be disjoint.

The average is 80 percent either way. The share receiving both could range from 60 to 80 percent.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Quality scorecard | Publish the component values and scoring rule next to the headline. |

## Failure signs

An average of item percentages is read as the percentage receiving every item.

## Cross-references

- [Evaluation Measure, Scale, Criterion, and Score](evaluation-measure-scale-criterion.md)
- [Mean, Median, Quantile, Variance, Standard Deviation, Standard Error, and Confidence Interval](statistical-summary-interval.md)
- [Absolute and relative gaps in service coverage](service-coverage-gap.md)

## Sources and provenance

- [Component Measures — The Measures Management System](https://mmshub.cms.gov/about-quality/types/composite-measure/component-measures) · mmshub.cms.gov
- [Composite Measures Overview — The Measures Management System](https://mmshub.cms.gov/about-quality/types/composite-measures/overview) · mmshub.cms.gov

The example is synthetic. The choice of distinctions and their application are editorial.
