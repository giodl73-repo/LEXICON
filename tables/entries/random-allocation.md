# Random assignment and allocation concealment

Status: candidate anchor entry

## Orientation

Random sequence generation specifies how assignments are chosen. Allocation concealment concerns whether someone enrolling a unit can anticipate the next assignment. Masking concerns who learns the assignment after it occurs.

**What makes assignment independent of selection?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `random-allocation-sequence` | How are successive assignments generated? | chance mechanism and assignment unit |
| `allocation-concealment` | Who can anticipate the next assignment? | access to the sequence before enrollment |
| `enrollment-commitment` | When is the unit committed relative to disclosure? | point of irreversible inclusion |
| `allocation-implementation` | Was the recorded allocation applied as generated? | sequence position and actual assignment |
| `postassignment-masking` | Who knows the condition while acting or measuring? | knowledge by role after assignment |

## Root factorization

```text
random-allocation
  := chance mechanism and assignment unit
   x access to the sequence before enrollment
   x point of irreversible inclusion
   x sequence position and actual assignment
   x knowledge by role after assignment
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Chance generation and concealed assignment | use of a random list | Check whether the recruiter could see the list before accepting a unit. |

## Dependencies and stopping boundary

Probability supplies a model for the draw. This question concerns the chronology of assignment and the opportunity for selective enrollment, independent of later masking.

## Selection procedure

**Worked example** · A school lottery uses a shuffled list. The clerk sees tomorrow's places and can still rearrange the order of applications. The draw and enrollment process raise different questions.

Compare the time stamps of list access, enrollment lock and disclosure. Mark the second check unresolved if access logs are missing.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Random number list | Separate generation, protected enrollment and knowledge after assignment. |

## Failure signs

An unpredictable sequence is assumed to be concealed from a recruiter who can read it.

## Cross-references

- [Association, Causal Effect, Influence, Mechanism, Intervention, and Attribution](causal-reasoning.md)
- [Probability, Risk, and Uncertainty](probability-risk-uncertainty.md)

## Sources and provenance

- [Chapter 8: Assessing risk of bias in a randomized trial · Cochrane](https://www.cochrane.org/authors/handbooks-and-manuals/handbook/current/chapter-08) · cochrane.org
- [1.4 Experimental Design and Ethics - Statistics · OpenStax](https://openstax.org/books/statistics/pages/1-4-experimental-design-and-ethics) · openstax.org

The example is synthetic. The comparison is an editorial application of the cited material.
