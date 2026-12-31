# Beta shapes from a mean and variance

Status: candidate anchor entry

## Orientation

For an ordinary beta distribution on the unit interval let m be the mean and v the variance. The sum of the shapes, k, is m times (1 minus m) divided by v, minus one. Then alpha equals m times k and beta equals (1 minus m) times k. Both shapes must be positive.

**How do I recover alpha and beta from a desired mean and variance?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `unit-interval-mean` | Is m strictly between zero and one? | interior mean |
| `admissible-beta-variance` | Is v positive and strictly less than m times (1 minus m)? | feasible variance |
| `beta-concentration` | What sum of positive shapes reproduces the variance? | concentration k |
| `beta-shape-pair` | How is k divided between alpha and beta? | positive shape parameters |
| `beta-moment-check` | Do the shapes return the requested two moments? | forward substitution |

## Root factorization

```text
beta-moment-fit
  := interior mean
   x feasible variance
   x concentration k
   x positive shape parameters
   x forward substitution
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Mean and concentration | both determine the distribution | Hold the ratio of the shapes fixed while increasing their sum. The mean stays put and the variance shrinks. |

## Dependencies and stopping boundary

Matching two moments selects a member of this family. A variable bounded between zero and one can also have point masses that an ordinary beta density cannot supply.

## Selection procedure

**Worked example** · For m equal to 0.4 and v equal to 0.04, the product m times (1 minus m) is 0.24.

Divide by 0.04 and subtract one to get k equal to 5. The shapes are 2 and 3. Their mean is 2 over 5 and the variance is 0.24 divided by 6.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Distribution parameter table | Invert the moments and reject impossible inputs before fitting. |

## Failure signs

The calculation inserts a standard deviation where the inversion requires its square.

## Cross-references

- [Probability, Risk, and Uncertainty](probability-risk-uncertainty.md)
- [Mean, Median, Quantile, Variance, Standard Deviation, Standard Error, and Confidence Interval](statistical-summary-interval.md)
- [Mathematical Function, Variable, Equation, Identity, Solution, Root, Derivative, Iteration, and Convergence](mathematical-relation-solving.md)
- [Bayes’ rule and reversing a conditional probability](bayes-reversal.md)

## Sources and provenance

- [Statlect, beta distribution](https://www.statlect.com/probability-distributions/beta-distribution) · www.statlect.com
- [R reference, beta density and moments](https://stat.ethz.ch/R-manual/R-devel/library/stats/html/Beta.html) · stat.ethz.ch

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
