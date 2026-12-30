# Type I, Type II and the direction of a testing error

Status: candidate anchor entry

## Orientation

Write the null first. Type I rejects a true null, like a false alarm when the null says all is quiet. Type II fails to reject a false null, like a missed alarm under a particular signal. Power is the probability of rejection under a specified alternative. Failing to reject alone does not establish the null.

**Which error is the false alarm?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `null-state` | What situation does the null describe? | reference hypothesis |
| `rejection-decision` | Did the test cross its rejection criterion? | action of the test |
| `type-one-error` | Was a true null rejected? | false rejection |
| `type-two-error` | Did the test miss a specified departure? | failure to reject a false null |
| `test-power` | How often is that departure detected under repeated use? | one minus the miss probability |

## Root factorization

```text
test-error-direction
  := reference hypothesis
   x action of the test
   x false rejection
   x failure to reject a false null
   x one minus the miss probability
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Type I and Type II | the decision and the true state differ | Remember I as inventing an effect when the null says no effect. II misses a real departure. Rewrite the labels if the null changes. |

## Dependencies and stopping boundary

A positive classifier label need not mean rejection of the chosen null. State both conventions before using an alarm analogy.

## Selection procedure

**Worked example** · In a simulation the machine is within tolerance. The null states that the machine is within tolerance. The test rejects.

The simulation tells us the null is true, making this Type I. With a real departure and no rejection the result would instead be Type II.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Two-by-two table | Recover error names from the chosen null and decision without memorizing table position. |

## Failure signs

A laboratory calls every non-rejection proof that no effect exists.

## Cross-references

- [Classification threshold and confusion matrix](classification-threshold.md)
- [Probability, Risk, and Uncertainty](probability-risk-uncertainty.md)
- [Perceptual sensitivity and response criterion](signal-detection.md)
- [What a p-value conditions on](p-value-interpretation.md)

## Sources and provenance

- [Penn State, hypothesis tests and power](https://online.stat.psu.edu/stat415/Lesson09) · online.stat.psu.edu
- [OpenStax, Type I and Type II errors](https://openstax.org/books/introductory-statistics-2e/pages/9-2-outcomes-and-the-type-i-and-type-ii-errors) · openstax.org

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
