# Sampling with replacement and changing odds

Status: candidate anchor entry

## Orientation

With independent uniform draws and replacement from a fixed urn, the chance of red remains constant. A fixed number of such binary trials gives a binomial count. Uniform draws without replacement from a finite population give a hypergeometric count. After a red draw both the number of red items and the number available fall by one.

**Can I use the same probability on every draw?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `finite-urn` | Which items and colors form the population? | initial composition |
| `replacement-rule` | Is the sampled item returned before the next draw? | update to the pool |
| `trial-independence` | Does the first result change the conditional law of the next? | dependence across draws |
| `conditional-composition` | How many target and total items remain after this history? | updated numerator and denominator |
| `success-count-law` | Which distribution describes the number selected? | binomial or hypergeometric model |

## Root factorization

```text
replacement-sampling
  := initial composition
   x update to the pool
   x dependence across draws
   x updated numerator and denominator
   x binomial or hypergeometric model
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Same marginal chance and independent draws | each draw position can have the same unconditional chance | Condition on the first draw and update the remaining inventory. |

## Dependencies and stopping boundary

A large population and small sample can make a binomial approximation useful. State the approximation and the actual drawing scheme.

## Selection procedure

**Worked example** · A bag contains two red and three blue counters. Draw red first and keep it out.

One red remains in four. The second chance conditional on the first red is one quarter, compared with two fifths if returned and remixed.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Urn formula | Test a constant-probability assumption by replaying a single draw. |

## Failure signs

A team removes sampled pieces from a small lot while modeling fresh independent draws.

## Cross-references

- [Population, Sample, Estimand, Estimate, and Generalization](sampling-generalization.md)
- [Mathematical Set, Collection, Membership, Relation, Function, and Structure](mathematical-set-collection-membership-relation-function-structure.md)
- [Probability, Risk, and Uncertainty](probability-risk-uncertainty.md)
- [Independent events and mutually exclusive events](independent-versus-disjoint.md)

## Sources and provenance

- [Penn State, binomial distribution](https://online.stat.psu.edu/stat414/Lesson10) · online.stat.psu.edu
- [OpenStax, hypergeometric distribution](https://openstax.org/books/introductory-statistics-2e/pages/4-5-hypergeometric-distribution) · openstax.org

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
