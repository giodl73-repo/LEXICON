# Pairing and within-pair differences

Status: candidate anchor entry

## Orientation

A paired comparison uses a meaningful link between observations, such as two conditions applied to the same unit. Each complete pair supplies a difference in a declared direction. Sorting independent lists into the same order creates no such link.

**What makes two measurements a usable pair?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `pairing-key` | What establishes the match? | identity shared across conditions |
| `condition-order` | Which reading is subtracted from which? | first and second condition |
| `complete-pair` | Which units contribute an observed difference? | two eligible values for one key |
| `paired-difference` | What is the difference for this unit? | oriented change within a match |
| `unpaired-remainder` | Whose outcomes drop out of the paired summary? | units lacking a counterpart |

## Root factorization

```text
paired-comparison
  := identity shared across conditions
   x first and second condition
   x two eligible values for one key
   x oriented change within a match
   x units lacking a counterpart
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Matching lengths and matching observations | two columns with equal row counts | Verify the shared key and the uniqueness of a reading within each condition before subtracting. |

## Dependencies and stopping boundary

General matching allows many kinds of correspondence. A paired analysis needs a defensible within-pair contrast. Handling lost observations requires an explicit missing-data assumption.

## Selection procedure

**Worked example** · A class records the same five runners before and after practice. One runner misses the second session and a visitor fills the lane.

Join on runner identity. Four runners contribute differences even though each session has five times.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Two sorted lists | Recover the individual matches and preserve the direction of each difference. |

## Failure signs

Two independent rankings are aligned by rank and interpreted as individual changes.

## Cross-references

- [Similarity, Difference, Analogy, Equivalence, and Match](similarity-difference-analogy-equivalence-match.md)
- [Mean, Median, Quantile, Variance, Standard Deviation, Standard Error, and Confidence Interval](statistical-summary-interval.md)
- [Blocking and comparisons within blocks](blocked-experiment.md)

## Sources and provenance

- [Analysis of paired observations](https://www.itl.nist.gov/div898/handbook/prc/section3/prc311.htm) · www.itl.nist.gov
- [Comparing Two Population Parameters – STAT 500 — Applied Statistics](https://online.stat.psu.edu/stat500/Lesson07) · online.stat.psu.edu

The example is synthetic. The choice of distinctions and their application are editorial.
