# Model selection, validation and test data

Fit a model on the training set. Compare candidate versions on a validation set. Reserve a separate test set for a final estimate of how well the selected procedure handles new data. A score used to make another design choice has already influenced the model.

## A small leak can look like skill

A delivery service tunes a model to predict late parcels. It tries several settings and picks the one with the smallest validation error. Looking again and again at the same validation scores can reward accidents of that sample. This is one reason an untouched final check matters.

## Choose a split that matches the claim

A random split can put almost identical observations in both groups. If the claim concerns new customers, keep each customer in one group. For next month’s shipments, test on later dates and learn any preprocessing from the training portion. In cross-validation, repeat the fitting and validation roles across folds. Keep the final evaluation outside the selection loop.

## Change one thing

A team selects a feature because it raised the test score. Can it still present that score as an untouched estimate?

That test set has become part of model selection. Keep the result as development evidence and evaluate the frozen procedure on new observations that match the intended use.

## Follow the Tables

- [Prediction, Forecast, Conditional Projection, Backtest, and Forecast Skill](../../../../tables/entries/prediction-forecast-conditional-projection-backtest-skill.md) · `backtest`
- [Evaluation Measure, Scale, Criterion, and Score](../../../../tables/entries/evaluation-measure-scale-criterion.md) · `evaluation-frame`
- [Does the residual sequence trigger the mill's run-order review?](../../../../guides/atlas/challenge-a-model.md#ordered-errors)

## Sources

- [Google Developers · Dividing a dataset](https://developers.google.com/machine-learning/crash-course/overfitting/dividing-datasets)
- [Google Developers · Overfitting](https://developers.google.com/machine-learning/crash-course/overfitting/overfitting)
