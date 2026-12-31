# Causation without correlation

Causation does not imply a nonzero Pearson correlation. A causal response can curve in a way that cancels its linear association with the setting. The familiar warning about inferring causation from correlation runs in the other direction.

## Turn a dial

Imagine a controller that sets the brightness of a display to the square of a dial reading. An experimenter sets the dial equally often to −1, 0 and 1. The corresponding brightness levels are 1, 0 and 1. Moving from 0 to 1 makes the display brighter by construction. The controller supplies the causal mechanism.

## Check the arithmetic

The mean dial setting is zero. The products of dial setting and brightness are −1, 0 and 1, with mean zero. The covariance is therefore zero, and both variables have nonzero variation. Pearson correlation is zero. The conditional pattern is still exact. This example distinguishes zero linear correlation from independence.

## Change one thing

If we use only settings 0 and 1 equally often, has the mechanism changed?

The rule is identical. On those two settings the brightness equals the setting, giving perfect positive correlation. The distribution of inputs matters.

## Follow the Tables

- [Association, Causal Effect, Influence, Mechanism, Intervention, and Attribution](../../../../tables/entries/causal-reasoning.md) · `causal-effect`
- [Association, Causal Effect, Influence, Mechanism, Intervention, and Attribution](../../../../tables/entries/causal-reasoning.md) · `intervention`
- [Residual patterns and model adequacy](../../../../tables/entries/residual-structure.md) · `residual-curvature`
- [Can the team calculate an additive interaction between polish and coating?](../../../../guides/atlas/require-common-support.md#two-surfaces)

## Sources

- [Stanford · Joint statistics, zero correlation with dependence](https://web.stanford.edu/class/archive/cs/cs109/cs109.1208/lectures/13_joint_statistics_blank.pdf)
- [Hernán and Robins · Causal Inference, What If](https://www.hsph.harvard.edu/miguel-hernan/wp-content/uploads/sites/1268/2024/04/hernanrobins_WhatIf_26apr24.pdf)
