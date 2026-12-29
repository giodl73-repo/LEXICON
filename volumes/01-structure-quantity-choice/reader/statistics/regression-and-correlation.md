# Correlation, linear regression and residuals

Pearson correlation summarizes the direction and strength of linear association without choosing a response variable. A regression of Y on X models how the response changes with X. In simple least squares with an intercept the fitted line minimizes the sum of squared vertical residuals.

## Read the units

A fitted delivery time in minutes is 8 + 2 times distance in kilometers. The slope is two minutes per additional kilometer. For a 4 km trip the fit gives 16 minutes. An observed 19 minutes gives a residual of +3 minutes. Correlation has no such units.

## What survives a change?

Changing kilometers to meters leaves the correlation unchanged and changes the slope to 0.002 minutes per meter. Reversing predictor and response generally gives a different least-squares problem. Neither direction alone proves a causal effect. Look for curvature, groups and influential points in the data.

## Change one thing

If the correlation is zero, must the variables be unrelated?

A symmetric U-shaped pattern can have zero linear correlation while the response depends strongly on distance from the center.

## Follow the Tables

- [Association, Causal Effect, Influence, Mechanism, Intervention, and Attribution](../../../../tables/entries/causal-reasoning.md) · `association`
- [Residual patterns and model adequacy](../../../../tables/entries/residual-structure.md) · `residual-definition`
- [Prediction interval and individual response](../../../../tables/entries/prediction-interval.md) · `individual-response-interval`
- [Does the residual sequence trigger the mill's run-order review?](../../../../guides/atlas/challenge-a-model.md#ordered-errors)

## Sources

- [Penn State STAT 501 · Simple linear regression](https://online.stat.psu.edu/stat501/Lesson01)
