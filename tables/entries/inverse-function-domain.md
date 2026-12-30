# Inverse functions and restricting the domain

Status: candidate anchor entry

## Orientation

An inverse function on the range must return one original input for each output. A function that sends two distinct inputs to the same value fails that condition. Restricting its domain can restore uniqueness. Check both orders of composition with the appropriate domains and ranges.

**Why does taking a square root fail to undo every square?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `inverse-domain` | Which original inputs are allowed? | domain before reversal |
| `output-range` | Which values actually occur as outputs? | domain of the inverse |
| `one-to-one-test` | Do distinct inputs ever share an output? | injectivity check |
| `inverse-branch` | Which restriction chooses one original input? | branch selection |
| `roundtrip-identity` | Does applying the inverse recover each input? | composition test |

## Root factorization

```text
inverse-function-domain
  := domain before reversal
   x domain of the inverse
   x injectivity check
   x branch selection
   x composition test
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Inverse and reciprocal | both can be written with a raised negative one in some contexts | Ask whether the operation undoes the mapping or divides one by its output. |

## Dependencies and stopping boundary

An inverse relation can contain several possible inputs. A single-valued inverse needs uniqueness on the chosen domain.

## Selection procedure

**Worked example** · Squaring sends both minus three and three to nine. The principal square root of nine returns three.

Restrict squaring to nonnegative inputs for the principal-root inverse. On nonpositive inputs use the negative of the principal root instead.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Function graph | Recover the branch omitted in a failed round trip. |

## Failure signs

A calculation drops the sign of an unknown number on taking the square root of its square.

## Cross-references

- [Mathematical Function, Variable, Equation, Identity, Solution, Root, Derivative, Iteration, and Convergence](mathematical-relation-solving.md)
- [Mathematical Set, Collection, Membership, Relation, Function, and Structure](mathematical-set-collection-membership-relation-function-structure.md)
- [Similarity, Difference, Analogy, Equivalence, and Match](similarity-difference-analogy-equivalence-match.md)
- [Convex functions and the cost of mixing](convex-function.md)

## Sources and provenance

- [OpenStax, inverse functions](https://openstax.org/books/college-algebra/pages/3-7-inverse-functions) · openstax.org
- [LibreTexts, inverse functions](https://math.libretexts.org/Bookshelves/Algebra/Intermediate_Algebra_for_Science_Technology_Engineering_and_Mathematics_%28Diaz%29/12%3A_Exponential_and_Logarithmic_Functions/12.01%3A_Inverse_functions) · math.libretexts.org

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
