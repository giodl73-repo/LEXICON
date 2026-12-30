# Variation between review panels

Status: candidate anchor entry

## Orientation

Different panels can weight novelty, evidential detail and fit differently. Assigning the same manuscripts independently to two panels allows a study of consistency under that process. Compare like outcomes at the same stage. Disagreement measures sensitivity to the process and does not by itself establish that reviewing is random.

**How can the same paper receive opposite recommendations?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `repeat-submission-unit` | Which unchanged manuscript was considered twice? | paired unit |
| `panel-independence` | Did panels see one another’s reasoning? | separation of assessments |
| `review-criterion` | What standards and weights guided each panel? | evaluation basis |
| `panel-disagreement` | Which decisions differ for the same submission? | matched discrepancy |
| `review-inference` | What other assignments could the result speak for? | scope of generalization |

## Root factorization

```text
review-variability
  := paired unit
   x separation of assessments
   x evaluation basis
   x matched discrepancy
   x scope of generalization
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Decision variation and arbitrary choice | different outcomes on similar work | Inspect whether the same work met different reviewers, criteria or stages before attributing the difference to chance. |

## Dependencies and stopping boundary

Agreement statistics measure consistency. They leave open whether either committee correctly identified a flaw.

## Selection procedure

**Worked example** · A venue repeats the review of ten papers. Two committees favor six papers apiece but agree on only four acceptances.

Two papers pass only the first committee and two only the second. Four of ten switch even though the acceptance rates match.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Acceptance rate | Recover switches concealed by identical totals. |

## Failure signs

A blog treats disagreement on two manuscripts as proof that all editorial decisions are lotteries.

## Cross-references

- [Interrater agreement on paired judgments](interrater-agreement.md)
- [Peer disagreement and the weight of a second judgment](peer-disagreement.md)
- [Replication and reproducibility](replication-reproducibility.md)
- [Referee recommendations and editorial decisions](referee-recommendation.md)

## Sources and provenance

- [PLOS One, agreement of referee recommendations](https://journals.plos.org/plosone/article?id=10.1371%2Fjournal.pone.0061401) · journals.plos.org
- [NeurIPS 2021 consistency experiment](https://blog.neurips.cc/2021/12/08/the-neurips-2021-consistency-experiment/) · blog.neurips.cc

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
