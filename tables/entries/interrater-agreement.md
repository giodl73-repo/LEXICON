# Interrater agreement on paired judgments

Status: candidate anchor entry

## Orientation

Agreement depends on paired observations, a defined match and the handling of missing ratings. Exact agreement counts equal ratings. Other measures may allow partial credit for close ratings or adjust for expected agreement. A shared ranking can coexist with persistent differences in level.

**How often do independent raters assign the same result to the same work?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `paired-ratings` | Are both raters scoring the identical response? | judgments of the same unit |
| `independent-rating` | Could a rater see the other's decision? | judgment recorded before reconciliation |
| `agreement-tolerance` | Does a neighboring category count? | distance allowed for a match |
| `exact-agreement` | How many of the paired ratings coincide? | proportion of eligible pairs with identical marks |
| `chance-adjustment` | Which model of expected matches is used? | correction for an expected level of agreement |

## Root factorization

```text
interrater-agreement
  := judgments of the same unit
   x judgment recorded before reconciliation
   x distance allowed for a match
   x proportion of eligible pairs with identical marks
   x correction for an expected level of agreement
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Agreement and association | patterns across two sets of ratings | Look for systematic level differences even when the rankings move together. |

## Dependencies and stopping boundary

Assessment identifies what was judged. Agreement measures a relation between judgments. Even perfect agreement supplies no independent guarantee of correctness.

## Selection procedure

**Worked example** · Two judges give 1, 2, 3 and 2, 3, 4 to the same three entries.

Their ordering agrees throughout. Exact matches number zero out of three.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Paired score sheet | Keep unmatched work out of the count unless the protocol defines its treatment. |

## Failure signs

The scorer reports agreement after replacing both original ratings with a consensus mark.

## Cross-references

- [Assurance, Assessment, Audit, Certification, and Accreditation](assurance-assessment-audit-certification.md)
- [Cardinality, Ordinality, Rank, Index, Relationship Cardinality, and Ordinal Scale Value](cardinality-ordinality-rank-index-relationship-cardinality-ordinal-scale-value.md)
- [Claim and Evidence](claim-evidence.md)
- [Moderation of assessment judgments](score-moderation.md)

## Sources and provenance

- [UC Santa Barbara, intercoder reliability](https://rcd.ucsb.edu/sites/default/files/2025-07/DLS-202507-intercodereliability-white.pdf#page=1) · rcd.ucsb.edu
- [Best Practices in Interrater Reliability](https://sstemler.faculty.wesleyan.edu/files/2016/09/2008_Stemler_Tsai_IRR.pdf#page=8) · sstemler.faculty.wesleyan.edu
- [Reliability](https://sbuonline.sbu.edu/onlinecampus/MSED/CE500/tutorsquickguidetostatistics.pdf#page=39) · sbuonline.sbu.edu

The example is synthetic. The choice of distinctions and their application are editorial.
