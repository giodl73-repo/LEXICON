# Encoded length and the size of a number

Status: candidate anchor entry

## Orientation

An unsigned integer written in b binary digits can approach two to the power b. A loop with one iteration per unit of its value can therefore double in length for each extra digit. A bound polynomial in a numerical capacity and an item count can be pseudopolynomial when the capacity is in binary.

**Why can a loop up to a number take exponential time in the input length?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `problem-encoding` | How is the instance written down? | declared representation |
| `argument-length` | How many symbols does the representation occupy? | encoded size |
| `numeric-parameter` | How large a value is represented? | magnitude of the parameter |
| `iteration-range` | What determines the last loop step? | enumerated indices |
| `pseudopolynomial-bound` | Is the bound polynomial in numeric magnitude, bit count or both? | complexity under a change of encoding |

## Root factorization

```text
encoded-input-length
  := declared representation
   x encoded size
   x magnitude of the parameter
   x enumerated indices
   x complexity under a change of encoding
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Bit length and numeric size | a measure of the same input | Double the value and compare the extra digits with the extra loop iterations. |

## Dependencies and stopping boundary

A numeral identifies a value. Complexity analysis needs the representation and a model of the work done per step.

## Selection procedure

**Worked example** · A planner fills a row for capacities from zero through 1,023. The binary limit has ten digits.

Count 1,024 cells. Eleven digits suffice for 2,047, which requires 2,048 cells. Constant work per cell still leaves a doubling.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Runtime table | Identify the source of a hidden exponential dependence. |

## Failure signs

The legend calls an algorithm linear because the table has one row per possible capacity.

## Cross-references

- [Number, Numeral, Quantity, Magnitude, and Measurement](number-numeral-quantity-magnitude-measurement.md)
- [Quantity Value, Numerical Value, Unit, Dimension, and Conversion](quantity-value-unit-conversion.md)
- [Mathematical Function, Variable, Equation, Identity, Solution, Root, Derivative, Iteration, and Convergence](mathematical-relation-solving.md)
- [Amortized cost over a sequence](amortized-operation.md)

## Sources and provenance

- [Illinois, dynamic programming and input size](https://courses.physics.illinois.edu/cs473/sp2021/Slides/03-dynamic-programming.pdf) · courses.physics.illinois.edu
- [Toronto, the knapsack recurrence](https://www.cs.toronto.edu/~vassos/c73-notes/Notes.pdf) · www.cs.toronto.edu
- [Portland State, polynomial time](https://web.cecs.pdx.edu/~maier/cs584/Lectures/lect09-11-ink.pdf) · web.cecs.pdx.edu

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
