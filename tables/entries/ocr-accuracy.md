# OCR accuracy and the unit of error

Status: candidate anchor entry

## Orientation

Optical character recognition turns image marks into text. A word can fail an exact comparison because of one character. A character edit rate instead counts changes against a reference transcription. Tokenization and normalization affect both.

**Why can an accurate character transcript contain many wrong words?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `ocr-reference` | Which transcription supplies the comparison? | checked reference text |
| `ocr-unit` | Are edits or exact tokens being counted? | unit of the recognition test |
| `ocr-normalization` | How are case and spacing treated? | agreed preprocessing of both texts |
| `ocr-error` | What mismatches count against the output? | insertions, deletions or substitutions |
| `word-match-rate` | What proportion of aligned words agree exactly? | share under the chosen word rule |

## Root factorization

```text
ocr-accuracy
  := checked reference text
   x unit of the recognition test
   x agreed preprocessing of both texts
   x insertions, deletions or substitutions
   x share under the chosen word rule
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Character edit rate and word match | both assess recognized text | Keep edit counts separate from the number of completely correct words. |

## Dependencies and stopping boundary

Retrieval may tolerate some recognition errors. A transcript audit does not establish which documents a search will find.

## Selection procedure

**Worked example** · Each of ten five-letter words has one substituted character. No words are added or lost.

Forty of fifty characters match by position, yet no word matches exactly.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Searchable text badge | State what a reported accuracy percentage counts. |

## Failure signs

A high character match is passed on as a word-level result.

## Cross-references

- [Retrieval precision and recall](retrieval-effectiveness.md)
- [Indexing and retrieval unit](indexing-retrieval-unit.md)
- [Access copy and preservation surrogate](preservation-surrogate.md)
- [Page segmentation and reading order](page-reading-order.md)

## Sources and provenance

- [Quality assurance, OCR-D](https://ocr-d.de/en/spec/ocrd_eval) · ocr-d.de
- [Chronicling America researcher guide](https://guides.loc.gov/chronicling-america/download-and-view) · guides.loc.gov

The example is synthetic. The choice of distinctions and their application are editorial.
