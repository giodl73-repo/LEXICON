# Cut scores and decisions at a boundary

Status: candidate anchor entry

## Orientation

A cut score separates categories on a particular scale for a stated purpose. Setting the boundary and applying it are different activities. A learner close to the boundary can receive a definite label under the rule even when the underlying measurement is uncertain.

**Which scores receive which label at a decision boundary?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `performance-categories` | What does each label signify? | groups defined for the decision |
| `standard-setting` | Who considered what evidence in choosing the cut? | process used to recommend a boundary |
| `cut-location` | On which scale is the boundary stated? | score marking the division |
| `equality-at-cut` | Which category includes equality? | treatment of a score exactly at the boundary |
| `classification-uncertainty` | How stable is a classification near the boundary? | possibility of a different decision on repeat measurement |

## Root factorization

```text
cut-score
  := groups defined for the decision
   x process used to recommend a boundary
   x score marking the division
   x treatment of a score exactly at the boundary
   x possibility of a different decision on repeat measurement
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Boundary and category | parts of a decision rule | Specify the comparison including equality before assigning the label. |

## Dependencies and stopping boundary

An ordinal scale arranges levels. A cut divides scores for a purpose. A change in category does not quantify the change in proficiency.

## Selection procedure

**Worked example** · A workshop admits scores of 40 or more on the converted scale. A learner has a raw 40.

Find the converted score before applying the admission rule.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Placement manual | Test the rule with a score just below, exactly at and just above the cut. |

## Failure signs

The spreadsheet sends a score exactly on the inclusive cut to the lower class.

## Cross-references

- [Cardinality, Ordinality, Rank, Index, Relationship Cardinality, and Ordinal Scale Value](cardinality-ordinality-rank-index-relationship-cardinality-ordinal-scale-value.md)
- [Assurance, Assessment, Audit, Certification, and Accreditation](assurance-assessment-audit-certification.md)
- [Requirement, Specification, Verification, and Validation](requirement-specification-verification-validation.md)
- [Percentile ranks and tied scores](percentile-rank.md)

## Sources and provenance

- [ETS, A Primer on Setting Cut Scores](https://www.ets.org/Media/Research/pdf/Cut_Scores_Primer.pdf#page=11) · www.ets.org
- [Applications of Criterion-Referencing to Schools](https://www.ets.org/research/policy_research_reports/publications/report/1974/hzcb.html) · www.ets.org

The example is synthetic. The choice of distinctions and their application are editorial.
