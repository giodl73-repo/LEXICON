# Constant percentage change and doubling time

Status: candidate anchor entry

## Orientation

Exponential change over equal intervals multiplies the current value by a constant factor. A fixed percentage therefore produces changing absolute increments. For a positive starting value and factor b above one, the doubling time in intervals is the logarithm of two divided by the logarithm of b under exponential interpolation.

**How can a quantity keep adding more while growing at a steady rate?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `growth-baseline` | Which initial value starts the sequence? | starting quantity |
| `growth-step` | What duration separates comparable observations? | equal interval |
| `multiplicative-factor` | Which ratio repeats from step to step? | growth or decay factor |
| `doubling-interval` | How long does a doubling take at this factor? | time to twice the starting value |
| `discrete-crossing` | At which allowed step does the value first reach the target? | first observed threshold crossing |

## Root factorization

```text
exponential-change
  := starting quantity
   x equal interval
   x growth or decay factor
   x time to twice the starting value
   x first observed threshold crossing
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Linear and exponential growth | a regular increase | Compare differences and ratios over equal intervals. One can stay fixed while the other changes. |

## Dependencies and stopping boundary

A descriptive growth pattern can end when resources run out. A fractional doubling time assumes behavior between recorded steps.

## Selection procedure

**Worked example** · A count begins at 100 and grows by ten percent per year. The next values are 110 and 121.

The increases are ten and eleven. The ratio stays 1.1. Doubling under continuous interpolation takes about 7.27 annual intervals, while the first year-end above 200 is year eight.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Growth-rate formula | Separate a fixed percentage from a fixed increment and an observed threshold from an interpolated time. |

## Failure signs

A forecast adds ten units forever after observing one ten-percent rise from a base of 100.

## Cross-references

- [Comparative Quantity](comparative-quantity.md)
- [Mathematical Function, Variable, Equation, Identity, Solution, Root, Derivative, Iteration, and Convergence](mathematical-relation-solving.md)
- [Time aggregation and observation frequency](temporal-aggregation.md)
- [Convex functions and the cost of mixing](convex-function.md)

## Sources and provenance

- [OpenStax, exponential functions](https://openstax.org/books/college-algebra/pages/6-1-exponential-functions) · openstax.org
- [LibreTexts, exponential and logarithmic models](https://math.libretexts.org/Courses/Cosumnes_River_College/Math_333%3A_Introduction_to_College_Algebra/06%3A_Exponential_and_Logarithmic_Functions/6.07%3A_Exponential_and_Logarithmic_Models) · math.libretexts.org

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
