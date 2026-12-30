# Online outlier detection in a time series

A simple online detector compares each incoming value with a window of earlier values. For example, keep the last 31 observations, take their median and the median absolute deviation from it, and flag a distance greater than four times that deviation. Record the result before moving the window. The cutoff is a starting policy to test.

## What to store

Keep a queue of 31 readings. Wait for a full window. If its median is 40 and the raw median absolute deviation is 3, a new value of 54 is 14 away, beyond the 12-unit band. Log the flag, remove the oldest value and append 54. If the scale is zero, use a documented minimum tolerance tied to measurement resolution or report that the score is unavailable.

## When the clock matters

A lunch rush can be unusual relative to the last half hour and routine for noon. For a seasonal series compare like times or score deviations from a seasonal forecast. Replay past data in arrival order to choose an alert rate. Long runs of unusual values can move the window and conceal a lasting change.

## Change one thing

The implementation adds each observation before scoring it. Is this still the same detector?

No. An incoming value can now influence its own comparison. The reference window has changed and its earlier alert counts no longer describe the new rule.

## Follow the Tables

- [Online outliers and the one-step forecast error](../../../../tables/entries/online-anomaly-score.md) · `forecast-origin`
- [Online outliers and the one-step forecast error](../../../../tables/entries/online-anomaly-score.md) · `postscore-update`
- [Median absolute deviation and resistant spread](../../../../tables/entries/median-absolute-deviation.md) · `robust-center`
- [Standardized departures and a moving reference](../../../../tables/entries/standardized-residual.md) · `flag-policy`
- [Could the noon warning have been produced online?](../../../../guides/atlas/challenge-a-live-alert.md#noon-spike)

## Sources

- [Microsoft, anomaly detection in streams](https://learn.microsoft.com/azure/stream-analytics/stream-analytics-machine-learning-anomaly-detection)
- [scikit-learn, time series training splits](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.TimeSeriesSplit.html)
- [NIST, measures of scale](https://www.itl.nist.gov/div898/handbook/eda/section3/eda356.htm)
- [NIST, detection of outliers](https://www.itl.nist.gov/div898/handbook/eda/section3/eda35h.htm)
