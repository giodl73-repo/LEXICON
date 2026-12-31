# Online outliers and the one-step forecast error

Status: candidate anchor entry

## Orientation

Build a forecast and uncertainty band from earlier observations. Compare the incoming value with the forecast for its own time and season. Log the discrepancy and decision before updating the learner. Replay a series by advancing the forecast origin one step at a time. A centered smoother may use future data.

**How can a monitor flag a strange value as soon as it arrives?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `forecast-origin` | Where does information for this forecast stop? | last available observation |
| `seasonal-expectation` | What value was expected for this phase of the cycle? | time-specific reference |
| `innovation-error` | How far is this reading from the prior forecast? | one-step forecast error |
| `alert-band` | Which deviations trigger review? | decision limits |
| `postscore-update` | When may the new value enter the baseline? | state update order |

## Root factorization

```text
online-anomaly-score
  := last available observation
   x time-specific reference
   x one-step forecast error
   x decision limits
   x state update order
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Unusual level and unusual innovation | a reading stands out | Compare the value with what was predictable at that hour. A large but regular peak can have a small innovation. |

## Dependencies and stopping boundary

A prediction interval provides a coverage target under assumptions. A sequence of alerts also needs a policy for dependence, repeats and model changes.

## Selection procedure

**Worked example** · Yesterday’s lunch peak was 80. At noon today the monitor predicted 82 with an upper alert limit of 95. The new reading is 90.

The surprise is 8. It stays below 95 even though it stands far above the overnight average. Record the time-specific comparison first.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Anomaly chart | Preserve the information boundary that makes a live alert reproducible. |

## Failure signs

A retrospective dashboard uses tomorrow’s readings to improve yesterday’s forecast.

## Cross-references

- [Prediction, Forecast, Conditional Projection, Backtest, and Forecast Skill](prediction-forecast-conditional-projection-backtest-skill.md)
- [Prediction interval and individual response](prediction-interval.md)
- [Residual patterns and model adequacy](residual-structure.md)
- [Exponentially weighted monitoring of a small drift](exponential-monitor.md)

## Sources and provenance

- [Microsoft, anomaly detection in streams](https://learn.microsoft.com/azure/stream-analytics/stream-analytics-machine-learning-anomaly-detection) · learn.microsoft.com
- [scikit-learn, time series training splits](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.TimeSeriesSplit.html) · scikit-learn.org
- [statsmodels, forecast errors and evaluation](https://www.statsmodels.org/stable/examples/notebooks/generated/statespace_forecasting.html) · www.statsmodels.org

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
