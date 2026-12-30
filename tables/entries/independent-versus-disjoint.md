# Independent events and mutually exclusive events

Status: candidate anchor entry

## Orientation

Disjoint events have an empty intersection. Independent events have joint probability equal to the product of their separate probabilities. Two disjoint events with positive probability cannot be independent. When one has probability zero, use the product test directly because conditioning on a zero-probability event needs special care.

**If two events never occur together, are they independent?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `outcome-space` | Which experiment gives both events meaning? | common probability space |
| `event-overlap` | Which outcomes count for both events? | intersection |
| `marginal-product` | What joint probability does independence predict? | product of the marginal probabilities |
| `joint-mass` | What probability belongs to the intersection? | observed or modeled joint probability |
| `independence-test` | Does the joint probability equal the product? | factorization criterion |

## Root factorization

```text
independent-versus-disjoint
  := common probability space
   x intersection
   x product of the marginal probabilities
   x observed or modeled joint probability
   x factorization criterion
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Disjointness and independence | a relation between two events | List the common outcomes and compare their mass with the product. A zero overlap can signal strong dependence. |

## Dependencies and stopping boundary

Pairwise independence of several events does not in general give joint independence. Counts from a sample are also subject to variation.

## Selection procedure

**Worked example** · On one fair die, even and odd each have probability one half and never coincide.

The product is one quarter. The joint probability is zero. Learning even rules out odd entirely.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Probability glossary | Use the same experiment for both a set test and a numerical test. |

## Failure signs

A model multiplies the chances of two incompatible positive-probability results on one throw.

## Cross-references

- [Mathematical Set, Collection, Membership, Relation, Function, and Structure](mathematical-set-collection-membership-relation-function-structure.md)
- [Probability, Risk, and Uncertainty](probability-risk-uncertainty.md)
- [Necessary and sufficient conditions](necessary-sufficient-condition.md)
- [Bayes’ rule and reversing a conditional probability](bayes-reversal.md)

## Sources and provenance

- [Penn State, conditional probability](https://online.stat.psu.edu/stat414/Lesson04) · online.stat.psu.edu
- [OpenStax, independent and mutually exclusive events](https://openstax.org/books/statistics/pages/3-2-independent-and-mutually-exclusive-events) · openstax.org

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
