# Understanding variance through three trips

Variance measures spread by averaging squared distances from the mean. A minute early and a minute late cannot cancel once squared. A trip that misses the mean by four minutes contributes sixteen times as much as one that misses by a single minute.

## Compare equal averages

Three trips of 9, 10 and 11 minutes average 10. Their squared deviations add to 2. Trips of 8, 10 and 12 minutes also average 10, with squared deviations adding to 8. Treating each list as the entire group gives variances of 2/3 and 8/3 minutes squared. Doubling every distance quadrupled the variance.

## Return to minutes

Take the square root to express the standard deviation in minutes. If these are independent draws used to estimate a larger population variance, the familiar unbiased estimator divides the sum of squares by two here, because the sample mean was fitted from the three observations.

## Change one thing

Every trip now includes the same five-minute walk. What happens to the variance?

The mean increases by five minutes. Each trip still differs from its new mean by exactly the same amount, so the variance stays fixed.

## Follow the Tables

- [Why sample variance uses one fewer degree of freedom](../../../../tables/entries/variance-divisor.md) · `squared-distance-total`
- [Why sample variance uses one fewer degree of freedom](../../../../tables/entries/variance-divisor.md) · `descriptive-divisor`
- [Why sample variance uses one fewer degree of freedom](../../../../tables/entries/variance-divisor.md) · `degrees-of-freedom`
- [Does the worksheet compute the requested sample variance?](../../../../guides/atlas/rebuild-the-spread.md#three-timings)

## Sources

- [Penn State, summarizing quantitative data](https://online.stat.psu.edu/stat500/Lesson01)
- [NIST, measures of scale](https://www.itl.nist.gov/div898/handbook/eda/section3/eda356.htm)
