# Unicode normalization and equality

Status: candidate anchor entry

## Orientation

A letter with an accent may have a precomposed representation and a canonically equivalent sequence of base plus combining mark. Normalizing both sides to NFC gives canonically equivalent text a shared representation. Compatibility forms such as NFKC also erase selected differences, including some formatting distinctions.

**Why can the same accented name fail an exact match?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `canonical-equivalence` | Which sequences represent canonically equivalent text? | canonical equivalence class |
| `normalization-form` | Which standard normalization is applied? | composition or decomposition policy |
| `comparison-inputs` | Which sides pass through the transform? | scope of preprocessing |
| `compatibility-fold` | Which extra distinctions does compatibility normalization lose? | compatibility mapping |
| `original-spelling-record` | Can the supplied sequence be recovered? | preserved source sequence |

## Root factorization

```text
unicode-normalization
  := canonical equivalence class
   x composition or decomposition policy
   x scope of preprocessing
   x compatibility mapping
   x preserved source sequence
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Canonical and compatibility equivalence | different encodings can compare together | Test superscript two against ordinary two. Compatibility normalization folds this pair while canonical normalization keeps it distinct. |

## Dependencies and stopping boundary

Normalization cannot decide whether two people with matching names are the same person. Case, spacing and spelling policies need separate decisions.

## Selection procedure

**Worked example** · A search box supplies e followed by a combining acute. The index contains precomposed é.

Normalize both to NFC before comparing. Keep the supplied string when reproducing the original entry matters.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Collation setting | Separate canonical spelling differences from additional search concessions. |

## Failure signs

A science catalog loses distinctions in exponents during a blanket compatibility fold.

## Cross-references

- [OCR accuracy and the unit of error](ocr-accuracy.md)
- [Similarity, Difference, Analogy, Equivalence, and Match](similarity-difference-analogy-equivalence-match.md)
- [Identity, Namespace, Naming, Classification, and Versioning](identity-naming-classification-versioning.md)
- [Bytes, code units and Unicode code points](unicode-encoding-length.md)

## Sources and provenance

- [Unicode Standard Annex 15, normalization forms](https://www.unicode.org/reports/tr15/) · www.unicode.org
- [Unicode Consortium, programming issues](https://unicode.org/faq/programming.html) · unicode.org

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
