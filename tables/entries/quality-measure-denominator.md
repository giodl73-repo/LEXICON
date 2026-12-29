# Quality measure exclusions and exceptions

Status: candidate anchor entry

## Orientation

A quality measure defines an initial population and the cases eligible for a criterion. Some specifications remove exclusions before testing performance. An exception can depend on a documented reason for missing an otherwise required action. The order is part of the specification.

**Which cases stay in the quality measure denominator?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `initial-measure-population` | Which cases enter the measure logic? | records eligible for initial consideration |
| `measure-denominator` | Whose records are assessed against the criterion? | group to which the performance rule applies |
| `denominator-exclusion` | Which cases are outside the measure by design? | condition removing a case before performance assessment |
| `denominator-exception` | Which unmet cases receive an allowed exception? | documented allowance under a conditional rule |
| `performance-numerator` | Which assessed cases meet the criterion? | eligible records satisfying the performance definition |

## Root factorization

```text
quality-measure-denominator
  := records eligible for initial consideration
   x group to which the performance rule applies
   x condition removing a case before performance assessment
   x documented allowance under a conditional rule
   x eligible records satisfying the performance definition
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| An exclusion and an exception | a case outside the final scored denominator | Follow the specification's order and ask whether satisfying the numerator would have changed the disposition. |

## Dependencies and stopping boundary

A policy exception allows departure from a rule. A measure specification determines how a documented reason affects the scored population and when to evaluate it.

## Selection procedure

**Worked example** · A training measure starts with 100 records, excludes ten, counts 72 successes and allows exceptions for six of the remaining unmet cases.

Under this rule the final fraction is 72 over 84. Preserve the six exceptions for review.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Performance fraction | Show the count remaining at each denominator step. |

## Failure signs

An exception is subtracted even when the record already satisfies the numerator under a rule that retains successes.

## Cross-references

- [Evaluation Measure, Scale, Criterion, and Score](evaluation-measure-scale-criterion.md)
- [Policy, Rule, Constraint, Decision, Review, Appeal, and Exception](policy-rule-constraint-decision-exception.md)
- [Absolute and relative gaps in service coverage](service-coverage-gap.md)

## Sources and provenance

- [Define the Denominator Exclusions — The Measures Management System](https://mmshub.cms.gov/measure-lifecycle/measure-specification/develop-specification/denominator/exclusions) · mmshub.cms.gov
- [Denominator Exceptions — The Measures Management System](https://mmshub.cms.gov/measure-lifecycle/measure-specification/develop-specification/denominator/exceptions) · mmshub.cms.gov

The example is synthetic. The choice of distinctions and their application are editorial.
