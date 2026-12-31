# Phrase search and positional evidence

Status: candidate anchor entry

## Orientation

A positional index records locations as well as document IDs. For a simple exact two-token phrase, the second term must occur one token position after the first under the same analysis. More permissive queries can allow gaps. Removed words may leave gaps in the position count.

**When do two term hits amount to a phrase?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `position-list` | Where does each term occur in this document? | token positions by term |
| `phrase-order` | Which term must come first? | required sequence |
| `phrase-offset` | What displacement should separate matching occurrences? | relative positions |
| `phrase-slack` | Which deviations does the query allow? | proximity tolerance |
| `field-boundary` | May a match cross this field or value boundary? | permitted search span |

## Root factorization

```text
positional-search
  := token positions by term
   x required sequence
   x relative positions
   x proximity tolerance
   x permitted search span
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Conjunction and exact phrase | both terms occur | Pair their positions. A conjunction alone can match terms many pages apart. |

## Dependencies and stopping boundary

Token positions come from the analyzer. Adjacent indexed positions need not be adjacent visible characters in the source.

## Selection procedure

**Worked example** · Cold occurs at positions 4 and 23. Frame occurs at 8 and 24.

Position 24 follows 23 immediately. The later pair supports the exact phrase even though the first occurrences are far apart.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Phrase query syntax | Recover the matching occurrence among repeated terms. |

## Failure signs

A first-hit-only check rejects a document whose second occurrence completes the phrase.

## Cross-references

- [Indexing and retrieval unit](indexing-retrieval-unit.md)
- [Retrieval precision and recall](retrieval-effectiveness.md)
- [Instant, Duration, Interval, Deadline, and Schedule](temporal-organization.md)
- [An inverted index and its postings](inverted-index.md)

## Sources and provenance

- [SQLite, the FTS5 extension](https://www.sqlite.org/fts5.html) · www.sqlite.org
- [Elastic, phrase queries](https://www.elastic.co/docs/reference/query-languages/query-dsl/query-dsl-match-query-phrase) · www.elastic.co

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
