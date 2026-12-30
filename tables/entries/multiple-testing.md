# Many tests, familywise error and false discoveries

Status: candidate anchor entry

## Orientation

A per-test threshold addresses one test. Familywise error is the chance of at least one false rejection in a chosen family. A Bonferroni rule divides the family budget by the number of tests. False discovery rate instead concerns the expected share of false rejections among rejections, counted as zero when there are none.

**Why do twenty tests need a different error policy?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `test-family` | Which comparisons share one error budget? | declared family |
| `per-test-level` | Which cutoff applies to a single comparison? | individual significance level |
| `familywise-error` | What is the chance of any false rejection in the family? | family-level risk |
| `false-discovery-rate` | Which fraction among reported discoveries is averaged? | expected false discovery proportion |
| `adjustment-choice` | Which procedure addresses the selected risk and dependence conditions? | multiplicity adjustment |

## Root factorization

```text
multiple-testing
  := declared family
   x individual significance level
   x family-level risk
   x expected false discovery proportion
   x multiplicity adjustment
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Any false alarm and false share | mistaken rejections matter | Compare the event of even one mistake with the proportion of mistakes among discoveries. |

## Dependencies and stopping boundary

Define the family before counting results. Different false discovery procedures have different assumptions. An adjustment cannot repair selective omission of tests from the record.

## Selection procedure

**Worked example** · A team wants familywise error at most 0.05 across twenty preplanned valid tests.

Bonferroni uses 0.05 divided by 20, or 0.0025 per test. The bound needs no independence across those tests. It can be conservative.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Significance table | Check that the reported correction matches the intended family and error target. |

## Failure signs

Only the three most striking outcomes enter the correction after twenty comparisons were tried.

## Cross-references

- [Mathematical Set, Collection, Membership, Relation, Function, and Structure](mathematical-set-collection-membership-relation-function-structure.md)
- [Probability, Risk, and Uncertainty](probability-risk-uncertainty.md)
- [Population, Sample, Estimand, Estimate, and Generalization](sampling-generalization.md)
- [Type I, Type II and the direction of a testing error](test-error-direction.md)

## Sources and provenance

- [Penn State, comparisons in one-way analysis](https://online.stat.psu.edu/stat503/Lesson03) · online.stat.psu.edu
- [SciPy, false discovery control](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.false_discovery_control.html) · docs.scipy.org

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
