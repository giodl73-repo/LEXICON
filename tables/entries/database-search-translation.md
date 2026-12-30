# Translating a search across bibliographic databases

Status: candidate anchor entry

## Orientation

Write a block for each idea. Combine its spelling variants and controlled headings with alternatives, then require the intended combination of blocks. Translate field labels, subject headings, phrase rules and truncation for each service. Inspect the parsed search and try independent known records.

**Why does a copied search string lose known papers?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `concept-block` | Which terms express the same search idea? | alternative vocabulary |
| `controlled-heading` | Which indexed subject label covers that idea? | database vocabulary |
| `free-text-field` | Where is the author’s wording searched? | declared text fields |
| `block-logic` | How are the topic blocks combined? | Boolean structure |
| `sentinel-record` | Does a previously identified relevant work survive? | diagnostic test record |

## Root factorization

```text
database-search-translation
  := alternative vocabulary
   x database vocabulary
   x declared text fields
   x Boolean structure
   x diagnostic test record
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Same syntax and same search | a reusable query | Inspect the field and heading actually searched in the destination service. |

## Dependencies and stopping boundary

A record can be absent from a database. Check that it exists there before blaming the search translation.

## Selection procedure

**Worked example** · A review requires both coastal erosion and monitoring. An imported string treats monitoring as an alternative to the entire erosion block.

Group shoreline and coast variants together. Require a separate monitoring block. Inspect the result for a known monitoring study.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Database help page | Move the planned search meaning across tools and test it with a known hit. |

## Failure signs

A field code becomes an ordinary search word in the second database.

## Cross-references

- [Metadata crosswalks and loss of meaning](metadata-crosswalk.md)
- [Search intent and relevance judgment](search-relevance.md)
- [Retrieval precision and recall](retrieval-effectiveness.md)
- [Backward and forward citation searching](citation-chasing.md)

## Sources and provenance

- [Cornell Library, translating search strategies](https://guides.library.cornell.edu/evidence-synthesis/translate) · guides.library.cornell.edu
- [PubMed, search field descriptions](https://pubmed.ncbi.nlm.nih.gov/help/) · pubmed.ncbi.nlm.nih.gov

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
