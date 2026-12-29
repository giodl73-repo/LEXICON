# A t statistic, its p value and a confidence interval

A t value measures a discrepancy from a proposed value in estimated standard errors. A p value is the probability, assuming the null model and its conditions, of a test statistic at least as extreme as the observed one in the specified direction or directions.

## From a difference to a tail

Suppose a sample mean is 14, the hypothesized mean is 10 and the estimated standard error is 2. The one-sample statistic is t = (14 − 10) / 2 = 2. Compare it to the appropriate t distribution using the test’s degrees of freedom. For a two-sided test count both tails beyond an absolute value of 2. A p value is not a probability that the null hypothesis is true.

## Where 95% confidence lives

A frequentist 95% confidence procedure is designed to include the fixed population mean in about 95% of intervals under repeated sampling with the stated assumptions. Once the data are fixed, this interval either covers the mean or misses it. Assigning a probability to the mean lying inside these particular endpoints would require additional modeling, such as a Bayesian posterior.

A confidence interval for a mean also differs from a prediction interval for one future observation. Neither a small p value nor a narrow interval establishes that an effect matters in practice.

## Change one thing

The estimate stays at 14 and the standard error doubles to 4. What happens with the same null value, degrees of freedom and two-sided test?

The t statistic falls to 1. The tail probability increases and the corresponding confidence interval widens. The estimated difference itself stays at four units.

## Follow the Tables

- [Mean, Median, Quantile, Variance, Standard Deviation, Standard Error, and Confidence Interval](../../../../tables/entries/statistical-summary-interval.md) · `standard-error`
- [Mean, Median, Quantile, Variance, Standard Deviation, Standard Error, and Confidence Interval](../../../../tables/entries/statistical-summary-interval.md) · `confidence-interval`
- [Did the new panel miss its individual prediction interval?](../../../../guides/atlas/challenge-a-model.md#one-panel)

## Sources

- [Penn State STAT 500 · Hypothesis testing](https://online.stat.psu.edu/stat500/Lesson06)
- [Penn State STAT 415 · Confidence intervals](https://online.stat.psu.edu/stat415/Lesson06)
