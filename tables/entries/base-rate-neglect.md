# Base rates and case evidence in judgment

Status: candidate anchor entry

## Orientation

A base rate describes how common a category is in a relevant population before a case-specific cue is considered. Judgments may underuse that information. To assess neglect, identify the population, the cue's diagnostic value and the judgment made with both available.

**Did the judgment give enough weight to the background frequency?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `background-prevalence` | What proportion belongs to the class before seeing the cue? | category frequency in the reference population |
| `case-cue` | What distinguishes this case? | feature observed for the current example |
| `cue-diagnosticity` | How differently do the classes generate it? | frequency of the cue within competing classes |
| `updated-proportion` | How many cases with the feature belong to the class? | share of the target class among cue cases |
| `base-rate-weighting` | What changes when the base rate changes? | use of prior frequency in the judgment |

## Root factorization

```text
base-rate-neglect
  := category frequency in the reference population
   x feature observed for the current example
   x frequency of the cue within competing classes
   x share of the target class among cue cases
   x use of prior frequency in the judgment
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Base rate and cue rate | probabilities involving a category | Distinguish the proportion in a class from the proportion showing a feature given the class. |

## Dependencies and stopping boundary

Conditional probability specifies a mathematical relation. Neglect is a claim about a judgment relative to relevant evidence. A wrong number may also result from a calculation error.

## Selection procedure

**Worked example** · Ten of 100 envelopes are priority. Eight priority and eighteen ordinary envelopes bear a star.

Among starred envelopes, eight of twenty-six are priority. Eight of ten answers a different question.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Natural frequency table | Tabulate cue cases inside each category before computing the share among all cue cases. |

## Failure signs

The fraction of priority envelopes bearing a star is quoted as the chance that a starred envelope is priority.

## Cross-references

- [Probability, Risk, and Uncertainty](probability-risk-uncertainty.md)
- [Confirmation bias in evidence search and appraisal](confirmation-bias.md)
- [Inference, Deduction, Induction, Abduction, and Analogy](inference-deduction-induction-abduction-analogy.md)
- [Necessary and sufficient conditions](necessary-sufficient-condition.md)

## Sources and provenance

- [9.1 Heuristics - Sense & Sensibility & Science](https://sensibility.berkeley.edu/index.php?title=9.1_Heuristics) · sensibility.berkeley.edu
- [Baylor University, reasoning and decision-making](https://openbooks.library.baylor.edu/cognition2/chapter/chapter-11-reasoning-and-decision-making/) · openbooks.library.baylor.edu
- [Tversky and Kahneman, Judgment under Uncertainty](https://psy.ucsd.edu/~mckenzie/TverskyKahneman1974Science.pdf#page=2) · psy.ucsd.edu

The example is synthetic. The choice of distinctions and their application are editorial.
