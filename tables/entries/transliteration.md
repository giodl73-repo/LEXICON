# Transliteration and recovery of source spelling

Status: candidate anchor entry

## Orientation

Transliteration represents writing in another script. Some schemes favor recoverable distinctions between signs. Others favor a familiar reading and can map several spellings to one output. Rules for particular sequences can matter as much as the individual characters.

**Can the original spelling be recovered from the transformed word?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `script-pair` | Which scripts are involved? | direction from source to target script |
| `transliteration-rule` | How is a sign or sequence represented? | correspondence under the selected scheme |
| `spelling-contrast` | Which source forms must remain distinct? | contrast relevant to recovery |
| `transliteration-collision` | Which spellings converge? | shared output from distinct sources |
| `round-trip-test` | Can converting back recover these examples? | observed recovery under stated rules |

## Root factorization

```text
transliteration
  := direction from source to target script
   x correspondence under the selected scheme
   x contrast relevant to recovery
   x shared output from distinct sources
   x observed recovery under stated rules
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Transliteration and translation | a reader may see a new alphabet in both | Ask whether the operation represents written forms or expresses the meaning in a different language. |

## Dependencies and stopping boundary

Pronunciation is a further question. A successful return to one source spelling cannot establish that every spelling is recoverable.

## Selection procedure

**Worked example** · Two source letters map to a plain letter and a marked letter. A search index keeps only the plain form.

The scheme can preserve a contrast the search copy loses. Check the output of the operation under review.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Parallel word list | Identify where two source spellings first collapse into one. |

## Failure signs

An index is used to reconstruct a distinction it deliberately removed.

## Cross-references

- [Phone, Phoneme, Grapheme, Orthography, and Pronunciation](phone-phoneme-grapheme-orthography-pronunciation.md)
- [Translation, Paraphrase, Equivalence, Adaptation, and Transcreation](translation-paraphrase-equivalence-adaptation-transcreation.md)
- [Lexeme, Word, Phrase, Clause, Sentence, and Utterance](lexeme-word-phrase-clause-sentence-utterance.md)
- [Romanization rules and catalog spellings](catalog-romanization.md)

## Sources and provenance

- [Unicode Transliteration Guidelines](https://cldr.unicode.org/index/cldr-spec/transliteration-guidelines) · cldr.unicode.org
- [CLDR Transforms, Unicode](https://cldr.unicode.org/translation/transforms) · cldr.unicode.org
- [Transliteration, Unicode ICU](https://icu4c-demos.unicode.org/icu-bin/locexp/ebu_EH/_/transliteration.html) · icu4c-demos.unicode.org

The example is synthetic. The choice of distinctions and their application are editorial.
