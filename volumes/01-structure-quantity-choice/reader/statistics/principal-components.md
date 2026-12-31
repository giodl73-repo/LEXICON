# Principal component analysis, eigenvectors and variance

Principal component analysis (PCA) rotates a centered set of measurements onto perpendicular directions. For ordinary covariance PCA, a unit eigenvector of the covariance matrix gives a direction. Its eigenvalue gives the variance of the observations projected onto that direction.

## Find the long axis

Imagine a long narrow cloud of points giving width and height in centimeters. The first principal direction runs along the largest spread. Each point’s signed projection from the center onto it is a score. The next direction captures the greatest remaining variance perpendicular to the first. Reversing the sign of an axis also reverses its scores without changing the fit.

## What survives compression?

If the only eigenvalues are 9 and 1 square centimeters, the first component accounts for 9 / (9 + 1), or 90% of total variance. Retaining it discards the thin direction. That direction might still distinguish two groups. Preserving variance and predicting a label are different goals.

Standardizing each variable before the analysis changes the relative weight of variables with different scales. With tied eigenvalues, individual axes within the tied space need not be unique.

## Change one thing

One column is converted from centimeters to millimeters and covariance PCA is rerun. Must the first axis stay fixed?

No. The numerical variance of that column increases by a factor of 100. A correlation-based analysis first divides by each variable’s standard deviation and removes this particular dependence on positive unit rescaling.

## Follow the Tables

- [Mean, Median, Quantile, Variance, Standard Deviation, Standard Error, and Confidence Interval](../../../../tables/entries/statistical-summary-interval.md) · `variance`
- [Model, Representation, and Simulation](../../../../tables/entries/model-representation-simulation.md) · `representation`
- [Error, Bias, Accuracy, Trueness, Precision, Resolution, and Calibration](../../../../tables/entries/measurement-quality.md) · `measurement-precision`

## Sources

- [Penn State STAT 505 · Principal components](https://online.stat.psu.edu/stat505/Lesson11)
- [Penn State STAT 508 · Principal components and dimension reduction](https://online.stat.psu.edu/stat508/Lesson07)
