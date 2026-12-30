# L1 penalties, the lasso and sparse models

The L1 norm adds absolute coefficient sizes. A lasso fit pays a penalty proportional to that sum. The absolute value has a corner at zero. In a range of cases the improvement in fit from moving a coefficient slightly in either direction is too small to pay the penalty, so exactly zero is optimal.

## A calculation in one dimension

Take the loss to be half the square of the distance from a proposed coefficient b to an unpenalized target z. Add λ times the absolute value of b, with λ positive. For z greater than λ the minimizing value is z − λ. For z below −λ it is z + λ. For every z in between, including both endpoints, the answer is zero. This is soft thresholding.

## Compare ridge regression

A squared penalty is smooth and flat at zero. It typically shrinks coefficients without creating the same interval of targets mapped to zero. In a regression with correlated predictors the selected variables can change as the data or scaling change. Sparsity alone cannot identify a cause.

## Change one thing

The target is 0.3 and the penalty weight is 0.5 in this example. What changes if the weight falls to 0.1?

At 0.5 the coefficient is zero. At 0.1 the positive target exceeds the threshold, leaving 0.2.

## Follow the Tables

- [Choice, Alternative, Criterion, Preference, Recommendation, and Selection](../../../../tables/entries/choice-alternative-selection.md) · `trade-off`
- [Mathematical Function, Variable, Equation, Identity, Solution, Root, Derivative, Iteration, and Convergence](../../../../tables/entries/mathematical-relation-solving.md) · `derivative`
- [Prediction, Forecast, Conditional Projection, Backtest, and Forecast Skill](../../../../tables/entries/prediction-forecast-conditional-projection-backtest-skill.md) · `backtest`

## Sources

- [Penn State · Regression shrinkage methods](https://online.stat.psu.edu/stat508/Lesson06)
- [Scikit-learn · Linear models and the lasso](https://scikit-learn.org/stable/modules/linear_model.html)
