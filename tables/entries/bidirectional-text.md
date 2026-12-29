# Logical order and display order in bidirectional text

Status: candidate anchor entry

## Orientation

Text can be stored in reading sequence and displayed in runs that have different directions. A paragraph in a right-to-left script may contain a left-to-right number or Latin name. The arrangement on a line depends on the surrounding text and how the line is laid out.

**Why can a number run left to right inside a right-to-left paragraph?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `logical-order` | In what sequence are the characters stored? | underlying character order |
| `visual-order` | Where do the characters appear on this line? | positions in the rendered line |
| `base-direction` | Which direction governs the paragraph? | default flow for the surrounding run |
| `directional-run` | Which span has a direction of its own? | embedded sequence and its direction |
| `order-recovery` | What survives copying or extraction? | relation of extracted text to the stored sequence |

## Root factorization

```text
bidirectional-text
  := underlying character order
   x positions in the rendered line
   x default flow for the surrounding run
   x embedded sequence and its direction
   x relation of extracted text to the stored sequence
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Storage and placement | one string has both | Compare the character sequence with the visible positions at the same boundary. |

## Dependencies and stopping boundary

A grapheme can have more than one underlying character. Screen position alone does not establish the stored sequence, particularly at line breaks.

## Selection procedure

**Worked example** · A catalog scan shows a three-digit year inside a Hebrew heading. A transcription reverses every character on the line, including the year.

Read the digits as their own run before deciding whether the stored number needs a correction.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Page image | Separate the order of a number from the flow of the surrounding text. |

## Failure signs

Reversing the whole line turns one date into another.

## Cross-references

- [Phone, Phoneme, Grapheme, Orthography, and Pronunciation](phone-phoneme-grapheme-orthography-pronunciation.md)
- [Lexeme, Word, Phrase, Clause, Sentence, and Utterance](lexeme-word-phrase-clause-sentence-utterance.md)
- [Concordance lines and context windows](concordance.md)
- [Transliteration and recovery of source spelling](transliteration.md)

## Sources and provenance

- [Internationalization glossary, W3C](https://www.w3.org/TR/2022/DNOTE-i18n-glossary-20220126/) · www.w3.org
- [Visual vs. logical ordering of text, W3C](https://www.w3.org/International/questions/qa-visual-vs-logical.var) · www.w3.org
- [Handling right-to-left scripts in HTML, W3C](https://www.w3.org/TR/2014/NOTE-i18n-html-tech-bidi-20140603/) · www.w3.org

The example is synthetic. The choice of distinctions and their application are editorial.
