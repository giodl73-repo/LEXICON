# Indexing and retrieval unit

Status: candidate anchor entry

## Orientation

An index can record the words in each paragraph while a search result opens a chapter. The unit indexed controls which terms can match together. The unit returned controls how much context a reader gets for the match.

**Should retrieval return a passage, document, or collection?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `indexing-unit` | Which span contributes terms to a single index record? | boundaries for feature extraction |
| `retrieval-unit` | What receives one score and one place in the list? | ranked object |
| `passage-window` | How far apart can words be and still count together? | local span of text |
| `result-snippet` | What part of the hit does the reader see first? | excerpt and selection rule |
| `containing-document` | Which larger object supplies the missing context? | parent identity and navigation |

## Root factorization

```text
indexing-retrieval-unit
  := boundaries for feature extraction
   x ranked object
   x local span of text
   x excerpt and selection rule
   x parent identity and navigation
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Passage and document | words indexed | A chapter can contain both terms while no paragraph contains them together. |

## Dependencies and stopping boundary

Collection membership handles which works belong together. This entry handles the boundaries used for matching and presentation within those works.

## Selection procedure

**Worked example** · An index finds “fee” in a footnote and “waiver” in an unrelated appendix. Ranking each section separately breaks the apparent match.

Record stable section offsets and test the same query against both levels. Check whether a heading supplies meaning the passage omits.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Concordance | Check the span over which matching words have to occur together. |

## Failure signs

A snippet borrows context from outside the indexed passage.

## Cross-references

- [Collection Identity, Membership, Arrangement, and Completeness](collection-identity-membership-arrangement-completeness.md)
- [Information, Data, Record, Schema, Signal, and Noise](information-data-signal-noise.md)

## Sources and provenance

- [Introduction to Information Retrieval, choosing a document unit](https://nlp.stanford.edu/IR-book/html/htmledition/choosing-a-document-unit-1.html) · nlp.stanford.edu
- [Introduction to Information Retrieval, result snippets](https://nlp.stanford.edu/IR-book/html/htmledition/results-snippets-1.html) · nlp.stanford.edu

The example is synthetic. The comparison is an editorial application of the cited material.
