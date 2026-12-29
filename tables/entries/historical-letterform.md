# Historical letterforms and diplomatic transcription

Status: candidate anchor entry

## Orientation

A script can use several shapes for one letter and similar shapes for different letters. A diplomatic transcription follows a declared convention for retaining source features. A normalized version can make a different choice.

**Is the unfamiliar sign another spelling or another way of writing the same letter?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `scribal-shape` | Which strokes are visible? | observed letterform |
| `comparison-alphabet` | Where does the writer use a clear parallel? | examples from the same hand |
| `letter-assignment` | What character does the form represent here? | reading in context |
| `transcription-policy` | Which distinctions should survive in the transcript? | editorial treatment of forms |
| `uncertain-letter` | Where do competing readings remain? | marked uncertainty at a character |

## Root factorization

```text
historical-letterform
  := observed letterform
   x examples from the same hand
   x reading in context
   x editorial treatment of forms
   x marked uncertainty at a character
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Shape variant and spelling variant | the page looks different | Compare recurrent forms in the same hand before changing the sequence of letters. |

## Dependencies and stopping boundary

Orthography concerns conventions of writing. A transcript can preserve a distinction or regularize it. A modern spelling can conceal uncertain evidence.

## Selection procedure

**Worked example** · One clerk uses a tall form inside words and a round form at their ends. Both occur in the same repeated name.

Compare clear instances and declare the transcription convention before reporting two spellings.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Modernized transcript | Preserve a route back to the visible form. |

## Failure signs

A typeface substitutes its own distinctions for the clerk's.

## Cross-references

- [Phone, Phoneme, Grapheme, Orthography, and Pronunciation](phone-phoneme-grapheme-orthography-pronunciation.md)
- [Textual witness and variant](textual-variant.md)
- [Diary entries and the time of inscription](diary-inscription.md)
- [Scribal hands and changes of copyist](scribal-hand.md)

## Sources and provenance

- [Transcribing early modern letterforms, Folger](https://www.folger.edu/blogs/collation/uv-ij-and-transcribing-other-early-modern-textual-oddities/) · www.folger.edu
- [Practical Paleography - Folgerpedia](https://folgerpedia.folger.edu/Practical_Paleography) · folgerpedia.folger.edu
- [Transcription - Folgerpedia](https://folgerpedia.folger.edu/Transcription) · folgerpedia.folger.edu

The example is synthetic. The choice of distinctions and their application are editorial.
