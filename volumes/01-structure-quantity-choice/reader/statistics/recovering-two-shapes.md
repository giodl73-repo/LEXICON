# Beta distribution parameters from a mean and variance

For a Beta distribution with mean m and variance v on the unit interval, calculate k = m(1 − m)/v − 1. The shape parameters are α = mk and β = (1 − m)k. A finite pair of positive shapes requires 0 < m < 1 and 0 < v < m(1 − m).

## A worked fit

Take m = 0.4 and v = 0.04. Then m(1 − m) = 0.24, so k = 6 − 1 = 5. The shapes are 2 and 3. Check the mean as 2/5 and the variance as 0.24/(5 + 1) = 0.04. The sum of the two shapes controls concentration at a fixed mean.

## Check the units first

If measurements are percentages on a 0 to 100 scale, divide the mean by 100 and the variance by 10,000 before fitting on the unit interval. A reported standard deviation has to be squared to supply v. With empirical moments this is a method-of-moments fit. Other fitting criteria can produce different estimates.

## Change one thing

Keep m at 0.4 and increase v to 0.24. Can the two shapes stay positive?

No. The calculated k is zero. This boundary can be reached by a distribution concentrated on the two endpoints, outside the ordinary positive-shape Beta family.

## Follow the Tables

- [Beta shapes from a mean and variance](../../../../tables/entries/beta-moment-fit.md) · `admissible-beta-variance`
- [Beta shapes from a mean and variance](../../../../tables/entries/beta-moment-fit.md) · `beta-shape-pair`
- [Beta shapes from a mean and variance](../../../../tables/entries/beta-moment-fit.md) · `beta-moment-check`
- [Do shapes two and three meet the proposed beta moments?](../../../../guides/atlas/check-the-probability-model.md#prior-shapes)

## Sources

- [Statlect, beta distribution](https://www.statlect.com/probability-distributions/beta-distribution)
- [R reference, beta density and moments](https://stat.ethz.ch/R-manual/R-devel/library/stats/html/Beta.html)
