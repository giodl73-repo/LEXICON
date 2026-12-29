# Search intent and relevance judgment

Status: candidate anchor entry

## Orientation

A query records the words sent to a search system. Relevance relates a particular result to what someone is trying to do. A close word match can miss that purpose, and a relevant document can add little after an earlier result has supplied the answer.

**What makes a result useful for this query?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `information-need` | What would allow the searcher to stop? | task and stopping condition |
| `search-expression` | What did the searcher actually submit? | terms and operators |
| `topical-relevance` | Does the item address the subject? | subject match |
| `situational-relevance` | Can the item help with this particular decision? | task fit and context |
| `marginal-relevance` | What new evidence does another hit contribute? | information gained beyond earlier results |

## Root factorization

```text
search-relevance
  := task and stopping condition
   x terms and operators
   x subject match
   x task fit and context
   x information gained beyond earlier results
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Search score and relevance | ranked position | Hold the query fixed and change the reader's task. A high-scoring result can lose its usefulness. |

## Dependencies and stopping boundary

Use this entry for the fit between an item and a need. Evaluation measures aggregate individual judgments, and information structure describes how material is stored.

## Selection procedure

**Worked example** · For “harbor opening,” a historian needs the dedication date. A boat operator needs today's gate hours. A page listing only gate hours helps the operator.

Write a one-sentence success test before judging the first ten hits. Record ambiguous tasks separately.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Ranked hit list | Judge the gain for a specified task after earlier hits. |

## Failure signs

Every occurrence of the query counts as a useful answer.

## Cross-references

- [Information, Data, Record, Schema, Signal, and Noise](information-data-signal-noise.md)
- [Evaluation Measure, Scale, Criterion, and Score](evaluation-measure-scale-criterion.md)

## Sources and provenance

- [Introduction to Information Retrieval, evaluating retrieval systems](https://nlp.stanford.edu/IR-book/html/htmledition/information-retrieval-system-evaluation-1.html) · nlp.stanford.edu
- [Introduction to Information Retrieval, choosing a document unit](https://nlp.stanford.edu/IR-book/html/htmledition/choosing-a-document-unit-1.html) · nlp.stanford.edu

The example is synthetic. The comparison is an editorial application of the cited material.
