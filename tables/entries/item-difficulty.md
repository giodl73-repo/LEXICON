# Item difficulty as an observed proportion

Status: candidate anchor entry

## Orientation

For a dichotomously scored item the proportion correct gives a group-specific index often called item difficulty or facility. Larger proportions mean more success. The denominator, treatment of omitted responses and composition of the group can change the result.

**How difficult did this question prove for these examinees?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `scored-response` | How is a successful response defined? | outcome counted as correct |
| `item-denominator` | Which attempts are included? | examinees contributing to the index |
| `omitted-answer` | How are blanks scored or excluded? | response left blank |
| `proportion-correct` | What fraction succeeded? | correct count divided by the eligible total |
| `item-population-dependence` | Would another group be expected to perform differently? | sensitivity of the index to the group |

## Root factorization

```text
item-difficulty
  := outcome counted as correct
   x examinees contributing to the index
   x response left blank
   x correct count divided by the eligible total
   x sensitivity of the index to the group
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Difficulty index and perceived effort | descriptions of a demanding task | One counts successful responses. The other needs evidence about the work respondents experienced. |

## Dependencies and stopping boundary

A rank orders items. This measure describes observed success in a specified group. It does not estimate an invariant difficulty parameter without a model.

## Selection procedure

**Worked example** · Twelve learners answer correctly, three incorrectly and five leave a blank.

Including all twenty yields 60 percent correct. Using only the fifteen attempts gives 80 percent.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Class item report | Report the correct count and eligible denominator together. |

## Failure signs

A rise in the proportion correct is interpreted as proof of an easier item after changing the population.

## Cross-references

- [Distribution, Shape, Skewness, Tail, Outlier, and Extreme Value](distribution-shape-skewness-tail-outlier-extreme-value.md)
- [Cardinality, Ordinality, Rank, Index, Relationship Cardinality, and Ordinal Scale Value](cardinality-ordinality-rank-index-relationship-cardinality-ordinal-scale-value.md)
- [Assurance, Assessment, Audit, Certification, and Accreditation](assurance-assessment-audit-certification.md)
- [Distractor analysis and answer choices](distractor-analysis.md)

## Sources and provenance

- [Interpreting Test Results](https://testingservices.utexas.edu/scanning/interpreting-test-results) · testingservices.utexas.edu
- [Understanding Item Analyses – Institutional Assessment & Evaluation](https://www.washington.edu/assessment/scanning-scoring/scoring/reports/item-analysis/) · www.washington.edu

The example is synthetic. The choice of distinctions and their application are editorial.
