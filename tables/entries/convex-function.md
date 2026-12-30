# Convex functions and the cost of mixing

Status: candidate anchor entry

## Orientation

On a convex domain a function is convex when its value at every weighted average of two inputs is at most the same weighted average of their values, using nonnegative weights summing to one. In one dimension this makes successive secant slopes nondecreasing. A cost model with increasing marginal costs can have this shape. Actual technologies need separate justification.

**Why does a convex cost lie below the line between two production levels?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `convex-domain` | Which mixtures of possible inputs remain possible? | feasible line segment |
| `mixing-weight` | How much of each endpoint enters the comparison? | coefficient from zero to one |
| `chord-height` | What is the weighted average of the two outputs? | line between function values |
| `convexity-gap` | How does the value at the mixture compare with that line? | test of the convex inequality |
| `marginal-slope` | How do incremental costs change with output? | nondecreasing slope condition |

## Root factorization

```text
convex-function
  := feasible line segment
   x coefficient from zero to one
   x line between function values
   x test of the convex inequality
   x nondecreasing slope condition
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Convex and increasing | both can describe a rising cost graph | Check how slopes change. A rising curve can flatten and an affine function can be both convex and concave. |

## Dependencies and stopping boundary

Fixed setup costs or indivisible outputs can invalidate the model or its domain. A midpoint observation is a diagnostic, not a general proof.

## Selection procedure

**Worked example** · Cost is the square of output. Outputs two and six cost four and thirty-six. Their midpoint output is four.

The average endpoint cost is twenty. Producing four costs sixteen, below the chord. The comparison uses identical weights for output and cost.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Convexity definition | Translate the inequality into a claim about a proposed cost schedule. |

## Failure signs

The analyst declares a cost convex solely because every extra unit costs something.

## Cross-references

- [Mathematical Function, Variable, Equation, Identity, Solution, Root, Derivative, Iteration, and Convergence](mathematical-relation-solving.md)
- [Mean, Median, Quantile, Variance, Standard Deviation, Standard Error, and Confidence Interval](statistical-summary-interval.md)
- [Comparative Quantity](comparative-quantity.md)
- [Constant percentage change and doubling time](exponential-change.md)

## Sources and provenance

- [Boyd and Vandenberghe, Convex Optimization](https://web.stanford.edu/~boyd/cvxbook/bv_cvxbook.pdf) · web.stanford.edu
- [Washington, convexity](https://sites.math.washington.edu/~burke/crs/cvx15/notes/RoW_convexity.pdf) · sites.math.washington.edu

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
