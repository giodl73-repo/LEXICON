# Correlation between a nominal group and a continuous outcome

For a nominal variable with two groups and a continuous response, point-biserial correlation is ordinary correlation with a zero-one indicator. For several unordered groups, eta squared from a one-way analysis measures the share of variation due to differences in group means. It needs nonzero total variation.

## Change the labels

Suppose the average waiting times for the green, blue and gold lines are 4, 12 and 4 minutes with equal group sizes. The middle label has the highest mean. Coding the lines 1, 2 and 3 gives zero linear correlation here. Reordering the codes can change that answer while leaving all the waits unchanged.

## What the ratio measures

Weight each squared difference between a group mean and the grand mean by the group size. Divide their sum by the sum of squared distances of all individual observations from the grand mean. This descriptive ratio can miss differences in spread. Formal inference also depends on the sampling design and model.

## Change one thing

Swap the codes 0 and 1 in a two-group study. What changes?

The sign of the point-biserial correlation reverses. Its magnitude and the share of variation attributable to the group means stay the same.

## Follow the Tables

- [Within-group and between-group variation](../../../../tables/entries/group-variance-partition.md) · `nominal-partition`
- [Within-group and between-group variation](../../../../tables/entries/group-variance-partition.md) · `eta-squared-share`
- [Within-group and between-group variation](../../../../tables/entries/group-variance-partition.md) · `indicator-correlation`
- [Does this comparison respect the three unordered paint colors?](../../../../guides/atlas/rebuild-the-spread.md#color-groups)

## Sources

- [Penn State, analysis of variance](https://online.stat.psu.edu/stat800/Lesson09)
- [SciPy, point-biserial correlation](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.pointbiserialr.html)
