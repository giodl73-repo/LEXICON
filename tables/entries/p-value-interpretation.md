# What a p-value conditions on

Status: candidate anchor entry

## Orientation

A p-value measures, under a specified model including the null, the probability of a test result at least as extreme as the observed one in the chosen direction or directions. It describes a tail of the reference distribution. Assigning probability to a hypothesis given the data needs a different analysis. Report the effect estimate and its uncertainty too.

**Does a p-value of 0.03 mean the null has a three percent chance of being true?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `null-reference-model` | Under which hypothesis and assumptions is the calculation made? | reference distribution |
| `test-statistic` | What numerical feature orders possible outcomes? | chosen statistic |
| `extremeness-rule` | Which departures count as at least this extreme? | tail definition |
| `tail-area` | How much reference probability falls in that region? | p-value |
| `practical-size` | How large is the effect in the original units? | substantive magnitude |

## Root factorization

```text
p-value-interpretation
  := reference distribution
   x chosen statistic
   x tail definition
   x p-value
   x substantive magnitude
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Data under the null and the null given data | a hypothesis and observations enter the question | Inspect which part is held fixed when the probability is computed. |

## Dependencies and stopping boundary

A small p-value can accompany a tiny effect. Selection of analyses after inspecting results changes the credibility of the stated reference calculation.

## Selection procedure

**Worked example** · Under a fixed null model, 30 of 1,000 equally probable outcomes have a statistic at least as large as the observed one. The test is upper-tailed.

The p-value is 0.03. There are no 1,000 candidate hypotheses here from which to count the true ones.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Significance threshold | Read the conditioning and ordering directly from the reference calculation. |

## Failure signs

A headline turns a tail area into the probability that a theory is false.

## Cross-references

- [Probability, Risk, and Uncertainty](probability-risk-uncertainty.md)
- [Mean, Median, Quantile, Variance, Standard Deviation, Standard Error, and Confidence Interval](statistical-summary-interval.md)
- [Claim and Evidence](claim-evidence.md)
- [Type I, Type II and the direction of a testing error](test-error-direction.md)

## Sources and provenance

- [Penn State, hypothesis tests and power](https://online.stat.psu.edu/stat415/Lesson09) · online.stat.psu.edu
- [American Statistical Association, statement on p-values](https://www.stat.berkeley.edu/~aldous/Real_World/ASA_statement.pdf) · www.stat.berkeley.edu
- [Penn State, hypothesis testing](https://online.stat.psu.edu/stat200/Lesson06) · online.stat.psu.edu

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
