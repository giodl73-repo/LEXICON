# Retrieval precision and recall

Status: candidate anchor entry

## Orientation

Precision is the proportion of retrieved items judged relevant. Recall is the proportion of all relevant items retrieved under the reference judgments. A system can recover almost everything while returning a great deal of unrelated material.

**How much relevant material did the search find and how much review did it create?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `judged-relevance-set` | Which items count as relevant for this query? | topic and reference judgments |
| `retrieval-hit` | How many relevant items were found? | returned item judged relevant |
| `irrelevant-return` | What adds review work without a hit? | retrieved item outside the relevant set |
| `retrieval-precision` | What fraction of the returned set helps? | relevant hits and all returned items |
| `retrieval-recall` | What fraction of available relevant material was found? | relevant hits and all relevant items |

## Root factorization

```text
retrieval-effectiveness
  := topic and reference judgments
   x returned item judged relevant
   x retrieved item outside the relevant set
   x relevant hits and all returned items
   x relevant hits and all relevant items
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| High precision and high recall | many useful results | Change the number of irrelevant returns while holding the retrieved relevant items fixed. Only precision changes. |

## Dependencies and stopping boundary

Relevance evaluates a result against a need. This entry summarizes retrieval over an assessed collection. With incomplete judgments the reference denominator requires qualification.

## Selection procedure

**Worked example** · A query retrieves twelve letters. Nine are relevant out of fifteen relevant letters in the collection.

Precision is nine twelfths and recall is nine fifteenths. State the cutoff when comparing these figures.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Results page | Measure both missed evidence and excess review at one cutoff. |

## Failure signs

A shorter list is called more complete because a larger share of its items is relevant.

## Cross-references

- [Search intent and relevance judgment](search-relevance.md)
- [Indexing and retrieval unit](indexing-retrieval-unit.md)
- [Perceptual sensitivity and response criterion](signal-detection.md)

## Sources and provenance

- [Introduction to Information Retrieval](https://nlp.stanford.edu/IR-book/pdf/irbookonlinereading.pdf#page=192) · nlp.stanford.edu
- [Information retrieval system evaluation](https://nlp.stanford.edu/IR-book/html/htmledition/information-retrieval-system-evaluation-1.html) · nlp.stanford.edu
- [Precision-Recall — scikit-learn 1.10.0 documentation](https://scikit-learn.org/stable/auto_examples/model_selection/plot_precision_recall.html) · scikit-learn.org

The example is synthetic. The choice of distinctions and their application are editorial.
