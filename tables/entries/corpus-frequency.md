# Corpus frequency, units and denominators

Status: candidate anchor entry

## Orientation

A raw count answers how many matching occurrences were retrieved. A normalized frequency divides by an exposure unit such as tokens and expresses the rate on a common scale. Distribution across documents can matter even when two rates are identical.

**How often does the expression occur in comparable amounts of text?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `corpus-composition` | Which genres, periods and speakers are represented? | texts included in the collection |
| `query-unit` | Which variants enter the search? | form, lemma or pattern counted |
| `token-count` | What is counted once per occurrence? | number of occurrences under a segmentation rule |
| `frequency-normalization` | What denominator and scale are used? | conversion to a common amount of text |
| `text-dispersion` | Are the matches concentrated in a few sources? | spread of occurrences across documents |

## Root factorization

```text
corpus-frequency
  := texts included in the collection
   x form, lemma or pattern counted
   x number of occurrences under a segmentation rule
   x conversion to a common amount of text
   x spread of occurrences across documents
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Count and rate | summaries of retrieved occurrences | Compare total text sizes before treating a larger count as a higher frequency. |

## Dependencies and stopping boundary

Quantity gives an amount. Corpus frequency adds a retrieval definition and exposure basis. Even a common rate may conceal different genre mixtures.

## Selection procedure

**Worked example** · An expression occurs 30 times in a million tokens and 40 times in two million.

The first sample has the higher rate, 30 against 20 per million, while the second has more occurrences.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Corpus dashboard | Reconstruct the rate from the match count and the corpus size. |

## Failure signs

An enlarged archive is credited with a usage surge solely because the count doubled.

## Cross-references

- [Number, Numeral, Quantity, Magnitude, and Measurement](number-numeral-quantity-magnitude-measurement.md)
- [Register, Style, Genre, Variety, and Idiolect](register-style-genre-variety-idiolect.md)
- [Lexeme, Word, Phrase, Clause, Sentence, and Utterance](lexeme-word-phrase-clause-sentence-utterance.md)
- [Concordance lines and context windows](concordance.md)

## Sources and provenance

- [Sketch Engine, relative frequency per million](https://support.sketchengine.eu/help/en-us/12-statistics/76-what-is-frequency-per-million-also-called-relative-frequency) · support.sketchengine.eu
- [Lancaster University, making statistical claims in corpus linguistics](https://www.lancaster.ac.uk/fass/projects/corpus/ZJU/xCBLS/chapters/A06.pdf#page=1) · www.lancaster.ac.uk

The example is synthetic. The choice of distinctions and their application are editorial.
