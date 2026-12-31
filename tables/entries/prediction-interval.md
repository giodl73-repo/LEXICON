# Prediction interval and individual response

Status: candidate anchor entry

## Orientation

A confidence interval for a mean response expresses uncertainty in the estimated mean at a setting. A prediction interval for a new observation also accounts for individual scatter under the model. Both depend on the setting and the assumptions used to construct them.

**Does an interval describe the average response or the next observation?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `prediction-setting` | Where will the next observation be made? | predictor values and population |
| `mean-response-interval` | Which mean is the interval intended to cover? | estimated conditional mean and uncertainty |
| `individual-response-interval` | What variation enters a prediction for one unit? | new observation and residual variation |
| `prediction-coverage` | How often should the procedure cover under the model? | coverage procedure and nominal level |
| `predictive-miss` | Did the new observation fall outside the stated range? | observed value and interval endpoints |

## Root factorization

```text
prediction-interval
  := predictor values and population
   x estimated conditional mean and uncertainty
   x new observation and residual variation
   x coverage procedure and nominal level
   x observed value and interval endpoints
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| A confidence band for a mean and an individual prediction interval | limits around a fitted response | Read the target label and find whether the calculation includes the variation of one future response. |

## Dependencies and stopping boundary

The interval entry covers sampling uncertainty in a summary. Here the extra question is whether the target itself contains fresh variation. A single miss cannot establish long-run coverage.

## Selection procedure

**Worked example** · At a fixed setting the mean response interval runs from 48 to 52 and the individual prediction interval from 40 to 60. A new item measures 55.

Compare 55 with the individual limits. Its distance from the narrower mean interval is a different question.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Fitted response plot | Match the interval to the quantity that will be checked. |

## Failure signs

An individual value outside the confidence interval for the mean is called a failed prediction.

## Cross-references

- [Mean, Median, Quantile, Variance, Standard Deviation, Standard Error, and Confidence Interval](statistical-summary-interval.md)
- [Prediction, Forecast, Conditional Projection, Backtest, and Forecast Skill](prediction-forecast-conditional-projection-backtest-skill.md)
- [Residual patterns and model adequacy](residual-structure.md)

## Sources and provenance

- [Prediction](https://www.itl.nist.gov/div898/handbook/pmd/section1/pmd132.htm) · www.itl.nist.gov
- [How do I estimate the average response for a particular set of predictor variable values?](https://www.itl.nist.gov/div898/handbook/pmd/section5/pmd511.htm) · www.itl.nist.gov
- [What are confidence intervals?](https://www.itl.nist.gov/div898/handbook/prc/section1/prc14.htm) · www.itl.nist.gov

The example is synthetic. The choice of distinctions and their application are editorial.
