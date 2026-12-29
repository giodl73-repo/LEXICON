# Case mix and risk-adjusted outcomes

Status: candidate anchor entry

## Orientation

Case mix describes the distribution of characteristics among a service's cases. A risk-adjusted outcome comparison uses a model or standardization to account for selected differences. The chosen predictors, timing and reference population determine the comparison.

**Which differences in starting risk does the comparison allow for?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `patient-case-mix` | Which starting profiles differ across services? | distribution of characteristics at entry |
| `baseline-risk-variable` | When was the proposed predictor observed? | characteristic measured before the outcome or service effect |
| `expected-outcome-count` | How many events does the reference model expect? | model predictions combined for a case group |
| `risk-adjusted-comparison` | How are the differences in starting profile handled? | observed outcomes relative to modeled or standardized outcomes |
| `adjustment-limitation` | Which differences could still affect the result? | omitted variables, overlap and model fit |

## Root factorization

```text
case-mix-adjustment
  := distribution of characteristics at entry
   x characteristic measured before the outcome or service effect
   x model predictions combined for a case group
   x observed outcomes relative to modeled or standardized outcomes
   x omitted variables, overlap and model fit
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| A crude outcome rate and an adjusted comparison | the same observed events | Identify the risk model, population and timing of the predictors before comparing estimated differences. |

## Dependencies and stopping boundary

Stratification describes group composition. Risk adjustment specifies which measured risks to account for in an outcome comparison. Some differences merit separate reporting even when adjustment is possible.

## Selection procedure

**Worked example** · Two services each record ten events. One model expects five for the first case mix and ten for the second.

Observed-to-expected ratios are two and one. Review prediction quality and uncertainty before interpreting the contrast.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Provider ranking | Name the risk model and report crude outcomes beside adjusted estimates. |

## Failure signs

A variable recorded after the service is treated as an uncontested baseline risk factor.

## Cross-references

- [Stratification and aggregation](stratification-aggregation.md)
- [Model, Representation, and Simulation](model-representation-simulation.md)
- [Absolute and relative gaps in service coverage](service-coverage-gap.md)

## Sources and provenance

- [CMS, risk adjustment in quality measurement](https://mmshub.cms.gov/sites/default/files/Risk-Adjustment-Quality-Measurement.pdf#page=1) · mmshub.cms.gov
- [Determine Risk Adjustment — The Measures Management System](https://mmshub.cms.gov/measure-lifecycle/measure-specification/data-protocol/risk-adjustment) · mmshub.cms.gov
- [Risk Adjustment/Stratification Procedures — The Measures Management System](https://mmshub.cms.gov/measure-lifecycle/measure-specification/risk-adjustment/procedures) · mmshub.cms.gov

The example is synthetic. The choice of distinctions and their application are editorial.
