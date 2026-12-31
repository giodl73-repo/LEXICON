# Exponentially weighted monitoring of a small drift

Status: candidate anchor entry

## Orientation

An exponentially weighted moving average combines a fraction of the latest observation with the complementary fraction of the previous statistic. Repeated small departures can move it steadily. Record the starting value, weight and control limits for this statistic. Its variation differs from that of individual readings.

**How can a run of ordinary readings reveal a persistent shift?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `monitor-initialization` | What state starts the recursion? | initial reference value |
| `prior-monitor-state` | Which accumulated value was available before this step? | previous weighted average |
| `smoothing-weight` | What fraction goes to the new reading? | current weight between zero and one |
| `smoothed-level` | What value follows the weighted update? | new monitoring statistic |
| `monitor-limits` | Which limits apply to that statistic? | control limits for the smoothed series |

## Root factorization

```text
exponential-monitor
  := initial reference value
   x previous weighted average
   x current weight between zero and one
   x new monitoring statistic
   x control limits for the smoothed series
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Single-reading and smoothed alert | a new reading changes the decision | Inspect how much past information survives and which series the limits were built for. |

## Dependencies and stopping boundary

An online forecast scores against a prior state. Here the plot can test the updated statistic itself. Correlation and changing spread can invalidate standard control limits.

## Selection procedure

**Worked example** · A monitor starts at 10. It gives each new reading a weight of one quarter. Two successive readings are 14.

The first update gives 11 and the next gives 11.75. A small current weight lets earlier readings continue to influence the chart.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Control chart | Reconstruct how the previous state enters the alert and which limits belong to it. |

## Failure signs

An operator switches from raw points to smoothed values and keeps the original limits without checking them.

## Cross-references

- [Check standard and measurement process control](check-standard.md)
- [Time aggregation and observation frequency](temporal-aggregation.md)
- [Mean, Median, Quantile, Variance, Standard Deviation, Standard Error, and Confidence Interval](statistical-summary-interval.md)
- [Online outliers and the one-step forecast error](online-anomaly-score.md)

## Sources and provenance

- [NIST, EWMA control chart](https://www.itl.nist.gov/div898/handbook/mpc/section2/mpc2211.htm) · www.itl.nist.gov
- [NIST, exponentially weighted monitoring](https://www.itl.nist.gov/div898/software/dataplot/refman1/auxillar/ewma.htm) · www.itl.nist.gov

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
