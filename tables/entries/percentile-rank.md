# Percentile ranks and tied scores

Status: candidate anchor entry

## Orientation

A percentile rank translates a score into a relative position. Some conventions count scores strictly below and others allocate a share of ties. Specify the group and convention before comparing reported ranks. A percentile is a score boundary in a distribution.

**What proportion of a reference group lies below this score?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `reference-distribution` | Which observations belong in the reference? | scores furnishing the comparison |
| `lower-count` | How many results are lower? | number of scores strictly below the target |
| `tie-treatment` | How are repeated scores handled? | share of equal scores counted |
| `rank-denominator` | What total defines the percentage? | number or weight of reference observations |
| `percentile-interpretation` | What statement about the group follows? | meaning of the relative position |

## Root factorization

```text
percentile-rank
  := scores furnishing the comparison
   x number of scores strictly below the target
   x share of equal scores counted
   x number or weight of reference observations
   x meaning of the relative position
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Percent correct and percentile rank | percentages attached to a score | Identify whether the denominator counts task opportunities or reference observations. |

## Dependencies and stopping boundary

Rank gives an order position. This entry translates that position to a proportion under a stated convention. Relative position alone leaves the content mastered open.

## Selection procedure

**Worked example** · Of twenty reference scores, twelve are lower and four equal the target.

Counting only lower scores gives 60 percent. Adding half the ties gives 70 percent.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Score distribution | Recompute the rank with and without half credit for ties. |

## Failure signs

A percentile rank of 70 is described as fourteen correct answers out of twenty items.

## Cross-references

- [Cardinality, Ordinality, Rank, Index, Relationship Cardinality, and Ordinal Scale Value](cardinality-ordinality-rank-index-relationship-cardinality-ordinal-scale-value.md)
- [Distribution, Shape, Skewness, Tail, Outlier, and Extreme Value](distribution-shape-skewness-tail-outlier-extreme-value.md)
- [Mathematical Function, Variable, Equation, Identity, Solution, Root, Derivative, Iteration, and Convergence](mathematical-relation-solving.md)
- [Norm and criterion interpretations of scores](norm-criterion-interpretation.md)

## Sources and provenance

- [Forum Guide to Education Indicators](https://nces.ed.gov/pubs2005/2005802.pdf#page=123) · nces.ed.gov
- [Percentiles](https://nces.ed.gov/nationsreportcard/ndehelp/webhelp/percentiles.htm) · nces.ed.gov
- [Scales, Norms, and Equivalent Scores](https://www.ets.org/Media/Research/pdf/Angoff.Scales.Norms.Equiv.Scores.pdf#page=92) · www.ets.org

The example is synthetic. The choice of distinctions and their application are editorial.
