# Search tokens at indexing and query time

Status: candidate anchor entry

## Orientation

A tokenizer divides text into units. An analyzer can also change case, remove terms or supply variants. Run the stored text and the query through their respective analyzers. The outputs must be compatible with the retrieval rule. They need not be identical if one side deliberately expands a term.

**Why does a hyphen change what the search finds?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `source-span` | Which characters form the original expression? | input boundaries |
| `term-split` | Does punctuation split or join the expression? | token boundary policy |
| `indexed-token` | Which terms does the stored text contribute? | document analysis |
| `query-token` | Which terms does the request produce? | query analysis |
| `variant-operator` | Are generated alternatives optional or compulsory? | logic among variants |

## Root factorization

```text
search-tokenization
  := input boundaries
   x token boundary policy
   x document analysis
   x query analysis
   x logic among variants
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Written word and token | a stretch of text | Inspect the analyzer output for a hyphen, apostrophe or script without spaces. |

## Dependencies and stopping boundary

Unicode normalization concerns equivalent sequences. Tokenization may split even a perfectly normalized string.

## Selection procedure

**Worked example** · An index stores ice and cap from ice-cap. Search sends the single token icecap.

Inspect the indexed terms. Emit ice and cap together from that query variant if the intended rule requires both parts. Test the change on other compounds.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Search tip | Put the two token streams side by side before guessing at synonyms. |

## Failure signs

The interface offers a suggestion containing exactly the same unsearchable token.

## Cross-references

- [Search intent and relevance judgment](search-relevance.md)
- [OCR accuracy and the unit of error](ocr-accuracy.md)
- [Indexing and retrieval unit](indexing-retrieval-unit.md)
- [Phrase search and positional evidence](positional-search.md)

## Sources and provenance

- [Elastic, tokenizer reference](https://www.elastic.co/docs/reference/text-analysis/tokenizer-reference) · www.elastic.co
- [Elastic, index and search analysis](https://www.elastic.co/docs/manage-data/data-store/text-analysis/index-search-analysis) · www.elastic.co

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
