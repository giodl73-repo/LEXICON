# Collocation and association in context

Status: candidate anchor entry

## Orientation

Collocation analysis identifies recurrent associations between expressions. Define co-occurrence by a window or grammatical relation. A raw count and an association score emphasize different patterns. Read concordance lines before assigning a stable meaning to the pairing.

**Does this pair occur together more often than a useful comparison would suggest?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `node-and-partner` | Which two units are paired? | expressions whose association is being tested |
| `cooccurrence-span` | When do occurrences count as together? | window or relation defining proximity |
| `joint-frequency` | How many qualifying pairs occur? | observed pair count |
| `association-baseline` | What comparison gives the count meaning? | reference for expected co-occurrence |
| `association-score` | How does the measure treat rare partners? | measure ranking the strength of a pairing |

## Root factorization

```text
collocation
  := expressions whose association is being tested
   x window or relation defining proximity
   x observed pair count
   x reference for expected co-occurrence
   x measure ranking the strength of a pairing
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Frequent neighbor and distinctive partner | words often seen around a target | Compare the neighbor's overall frequency with its behavior around the target. |

## Dependencies and stopping boundary

A phrase can be identified by structure. A collocation is supported by patterned use. Association alone leaves idiomatic meaning and cause open.

## Selection procedure

**Worked example** · A very common adjective appears near bridge fifty times. A rarer adjective appears near it twenty times.

Compare the marginal frequencies and the defined relation before deciding which partner is more distinctive.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Word sketch | Inspect the grammatical relation and the score behind a ranked partner. |

## Failure signs

The most common neighbor is automatically named the strongest association.

## Cross-references

- [Lexeme, Word, Phrase, Clause, Sentence, and Utterance](lexeme-word-phrase-clause-sentence-utterance.md)
- [Number, Numeral, Quantity, Magnitude, and Measurement](number-numeral-quantity-magnitude-measurement.md)
- [Register, Style, Genre, Variety, and Idiolect](register-style-genre-variety-idiolect.md)
- [Corpus frequency, units and denominators](corpus-frequency.md)

## Sources and provenance

- [Word sketch - collocations and word combinations](https://www.sketchengine.eu/guide/word-sketch-collocations-and-word-combinations/) · www.sketchengine.eu
- [logDice](https://www.sketchengine.eu/glossary/logdice/) · www.sketchengine.eu
- [Lancaster University, making statistical claims in corpus linguistics](https://www.lancaster.ac.uk/fass/projects/corpus/ZJU/xCBLS/chapters/A06.pdf#page=1) · www.lancaster.ac.uk

The example is synthetic. The choice of distinctions and their application are editorial.
