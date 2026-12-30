# An inverted index and its postings

Status: candidate anchor entry

## Orientation

An inverted index maps a term to postings that identify matching documents and sometimes positions or other details. For a conjunction intersect the document lists. For an inclusive alternative take their union. An absent posting can reflect an indexing decision even when the term is visible in the source.

**How can a search engine find documents without opening them all?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `term-dictionary` | Which terms have index entries? | searchable vocabulary |
| `posting-list` | Which records contain this indexed term? | term to document mapping |
| `posting-intersection` | Which documents occur on every required list? | conjunctive candidate set |
| `posting-union` | Which documents occur on any selected list? | disjunctive candidate set |
| `index-refresh` | When did new records enter the searchable copy? | visibility of updates |

## Root factorization

```text
inverted-index
  := searchable vocabulary
   x term to document mapping
   x conjunctive candidate set
   x disjunctive candidate set
   x visibility of updates
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Forward and inverted index | a relation between terms and documents | Start with a document to find its terms or start with a term to find the documents. |

## Dependencies and stopping boundary

An indexing unit tells us what a document ID represents. A posting says where to consider that document. Neither establishes usefulness.

## Selection procedure

**Worked example** · Moss occurs in records 2 and 5. Roof occurs in 5 and 8.

Intersect for both terms to keep 5. Union for either term to keep 2, 5 and 8. Inspect the lists before changing the ranking formula.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Search box description | Locate a missing candidate by the first posting list that omits it. |

## Failure signs

A curator adjusts ranking weights while the new document has no posting.

## Cross-references

- [Indexing and retrieval unit](indexing-retrieval-unit.md)
- [Retrieval precision and recall](retrieval-effectiveness.md)
- [Mathematical Set, Collection, Membership, Relation, Function, and Structure](mathematical-set-collection-membership-relation-function-structure.md)
- [Search tokens at indexing and query time](search-tokenization.md)

## Sources and provenance

- [Apache Lucene, inverted index file formats](https://lucene.apache.org/core/3_1_0/fileformats.html) · lucene.apache.org
- [Elastic, full-text search](https://www.elastic.co/what-is/full-text-search) · www.elastic.co

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
