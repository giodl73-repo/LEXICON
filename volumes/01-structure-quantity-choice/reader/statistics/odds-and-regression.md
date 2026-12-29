# Linear and logistic regression

Ordinary linear regression models the conditional mean directly. Binary logistic regression makes the log odds of one outcome a linear function of the predictors. The inverse transformation keeps a fitted probability between zero and one. A decision threshold adds a separate classification rule.

## Double the odds

For probability p the odds are p divided by 1 − p. Suppose the odds of a late delivery double per extra transfer, holding other terms fixed. Starting at probability 0.2 gives odds of 1 to 4. Doubling gives 1 to 2, or probability one third. Starting at 0.5 instead would lead to two thirds.

## What a coefficient means

Exponentiating a one-unit coefficient in the ordinary additive logit model gives an odds ratio. A fixed odds multiplier produces different probability changes at different starting values. A direct linear fit to binary outcomes can produce values outside the probability range.

## Change one thing

A dispatch team lowers its alert threshold from 0.6 to 0.4. Did its estimated probabilities go up?

The same scores can now trigger more alerts. Changing a decision cutoff need not change the fitted model.

## Follow the Tables

- [Probability, Risk, and Uncertainty](../../../../tables/entries/probability-risk-uncertainty.md) · `odds-in-favor`
- [Probability, Risk, and Uncertainty](../../../../tables/entries/probability-risk-uncertainty.md) · `event-probability`
- [Classification threshold and confusion matrix](../../../../tables/entries/classification-threshold.md) · `decision-cutoff`

## Sources

- [Penn State STAT 800 · Logistic regression](https://online.stat.psu.edu/stat800/Lesson10)
