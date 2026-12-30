# Bayes’ rule and reversing a conditional probability

Status: candidate anchor entry

## Orientation

The two questions condition on different sets. Count the shared cases, then divide by the count in the set named after “given.” When only rates are supplied, weight each group’s chance of producing the observation by its prior share. Divide the target group’s contribution by the total chance of the observation.

**If most marked pieces are red, are most red pieces marked?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `prior-share` | How frequent is the target group before the observation? | prior probability |
| `evidence-rate` | How often does the observed feature occur in each group? | conditional probability of evidence |
| `joint-contribution` | What share has both the target and the feature? | prior times conditional rate |
| `evidence-total` | What fraction across all groups shows the feature? | normalizing probability |
| `posterior-share` | Among cases with the feature, which share belongs to the target? | reverse conditional |

## Root factorization

```text
bayes-reversal
  := prior probability
   x conditional probability of evidence
   x prior times conditional rate
   x normalizing probability
   x reverse conditional
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Likelihood and posterior share | the same evidence concerns the same group | Change the group prevalence while holding the chance of evidence within each group fixed. The reverse probability can change. |

## Dependencies and stopping boundary

Base-rate neglect describes a judgment pattern. Bayes’ rule supplies the numerical comparison given an appropriate probability model and positive evidence probability.

## Selection procedure

**Worked example** · Of 100 tiles, ten are marked. Eight marked tiles and twelve unmarked tiles are red.

Eight of ten marked tiles are red. Of the twenty red tiles only eight are marked, giving 0.4 for the reverse question.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Bayes formula | Recover the denominator by enumerating every route to the observed evidence. |

## Failure signs

A report uses the success rate among marked tiles as the share of marked tiles among successes.

## Cross-references

- [Probability, Risk, and Uncertainty](probability-risk-uncertainty.md)
- [Base rates and case evidence in judgment](base-rate-neglect.md)
- [Classification threshold and confusion matrix](classification-threshold.md)
- [Independent events and mutually exclusive events](independent-versus-disjoint.md)

## Sources and provenance

- [Penn State, conditional probability](https://online.stat.psu.edu/stat414/Lesson04) · online.stat.psu.edu
- [Penn State, Bayes’ theorem](https://online.stat.psu.edu/stat414/Lesson06) · online.stat.psu.edu

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
