# Survey weights and population controls

Status: candidate anchor entry

## Orientation

A survey weight gives a responding unit a contribution to a population estimate. A design weight reflects selection probability. Nonresponse adjustments and calibration to known totals can change the final contribution.

**Which population does a weighted survey total represent?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `base-survey-weight` | How much population mass did the initial design assign? | selection probability and represented units |
| `response-adjustment` | How was missing participation handled? | response pattern within adjustment classes |
| `calibration-margin` | Which outside totals constrain the weights? | external population control and category |
| `final-analysis-weight` | Which weight belongs to this estimate? | adjustments and target population |
| `weight-support` | Where does a control have no contributing observation? | represented groups and absent cells |

## Root factorization

```text
survey-weighting
  := selection probability and represented units
   x response pattern within adjustment classes
   x external population control and category
   x adjustments and target population
   x represented groups and absent cells
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| A design weight and a final weight | a multiplier attached to a survey row | Follow the path from selection probability through response and calibration adjustments to the published weight. |

## Dependencies and stopping boundary

A weighted mean describes arithmetic. Survey weighting supplies the design and adjustment reasons for the multipliers. Matching totals alone cannot establish absence of bias within a group.

## Selection procedure

**Worked example** · The population file identifies 300 inland and 100 coastal businesses. All 40 returned forms come from inland businesses.

Identify the empty coastal group before calibrating. State any assumption required to extend inland values to the coast.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Population estimate | Check the target of each weight and whether the observed groups can support it. |

## Failure signs

A large multiplier on the last inland record is described as a coastal response.

## Cross-references

- [Mean, Median, Quantile, Variance, Standard Deviation, Standard Error, and Confidence Interval](statistical-summary-interval.md)
- [Population, Sample, Estimand, Estimate, and Generalization](sampling-generalization.md)
- [Survey nonresponse and differential participation](survey-nonresponse.md)

## Sources and provenance

- [Weighting](https://cdn.www.census.gov/programs-surveys/sipp/methodology/weighting.html) · cdn.www.census.gov
- [Applied Problems for Survey Sampling – STAT 506 — Sampling Theory and Methods](https://online.stat.psu.edu/stat506/Lesson11) · online.stat.psu.edu

The example is synthetic. The choice of distinctions and their application are editorial.
