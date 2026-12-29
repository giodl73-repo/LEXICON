# Classification threshold and confusion matrix

Status: candidate anchor entry

## Orientation

A cutoff translates an ordered score into a class assignment. A confusion matrix compares those assignments with reference labels. The meaning of each cell depends on which class counts as positive and how ties at the threshold are handled.

**Which classification errors change when a score cutoff moves?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `positive-class-convention` | Which class is called positive? | target label and direction |
| `decision-cutoff` | Does equality trigger the label? | score threshold and tie rule |
| `true-positive-cell` | Which flagged records match the target label? | positive prediction and positive reference |
| `false-positive-cell` | Which alerts disagree with negative labels? | positive prediction and negative reference |
| `false-negative-cell` | Which targets are missed? | negative prediction and positive reference |

## Root factorization

```text
classification-threshold
  := target label and direction
   x score threshold and tie rule
   x positive prediction and positive reference
   x positive prediction and negative reference
   x negative prediction and positive reference
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Changing a score and changing a threshold | a different predicted label | Hold the score file fixed and reapply the rule, including equality, before comparing the matrices. |

## Dependencies and stopping boundary

General monitoring gives thresholds their operational use. The matrix counts agreements and disagreements against a reference set. Label quality needs a separate audit.

## Selection procedure

**Worked example** · Two items score exactly 0.7. The published rule says at least 0.7, while an export labels only scores above it.

Inspect the true labels of the tied items. Correcting the tie rule can add both true and false positives.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Classifier score | Recover the cutoff, target class and two directions of error. |

## Failure signs

The positive class is switched between reports without relabeling the matrix axes.

## Cross-references

- [Objective, Control, Monitoring, and Response](control-monitoring-response.md)
- [Evaluation Measure, Scale, Criterion, and Score](evaluation-measure-scale-criterion.md)
- [Perceptual sensitivity and response criterion](signal-detection.md)

## Sources and provenance

- [Precision-Recall — scikit-learn 1.10.0 documentation](https://scikit-learn.org/stable/auto_examples/model_selection/plot_precision_recall.html) · scikit-learn.org
- [confusion_matrix_at_thresholds — scikit-learn 1.10.0 documentation](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.confusion_matrix_at_thresholds.html) · scikit-learn.org

The example is synthetic. The choice of distinctions and their application are editorial.
