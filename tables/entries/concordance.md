# Concordance lines and context windows

Status: candidate anchor entry

## Orientation

A concordance places each retrieved occurrence beside a span of surrounding text. A key word in context display makes recurring patterns easy to compare. Sorting, truncation and sampling can also hide evidence needed to distinguish senses.

**What does a search result show about the use of the word in context?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `concordance-node` | Which occurrence generated this line? | matched expression at the center |
| `context-window` | How far does the view extend? | text displayed around the node |
| `concordance-sort` | Which patterns does the ordering make visible? | ordering of lines by nearby material |
| `hit-sampling` | How did these examples enter the display? | selection of occurrences for inspection |
| `expanded-passage` | What does the surrounding passage resolve? | additional source context for interpretation |

## Root factorization

```text
concordance
  := matched expression at the center
   x text displayed around the node
   x ordering of lines by nearby material
   x selection of occurrences for inspection
   x additional source context for interpretation
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Hit and interpreted use | evidence from a corpus search | Check enough surrounding material to assign a sense and record uncertain cases. |

## Dependencies and stopping boundary

Sense coexistence concerns meanings available in a period. A concordance lets a reader inspect instances. A sorted screenful alone cannot estimate the prevalence of a sense.

## Selection procedure

**Worked example** · A concordance line ends at the bank. Expanding the line shows the next words refer to reeds beside a river.

Code the riverbank sense for this instance and retain the source location.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Usage file | Follow ambiguous lines back to the source passage before coding them. |

## Failure signs

An alphabetical block of similar right neighbors is presented as a random sample.

## Cross-references

- [Lexeme, Word, Phrase, Clause, Sentence, and Utterance](lexeme-word-phrase-clause-sentence-utterance.md)
- [Semantic change and shifts in usage](semantic-change.md)
- [Communication, Conversation, Discourse, Narrative, and Dialogue](communication-conversation-discourse-narrative-dialogue.md)
- [Collocation and association in context](collocation.md)

## Sources and provenance

- [Concordance - most powerful corpus search](https://www.sketchengine.eu/guide/concordance-a-tool-to-search-a-corpus/) · www.sketchengine.eu
- [Concordance - finding examples of use in context](https://www.sketchengine.eu/quick-start-guide/concordance-lesson/) · www.sketchengine.eu

The example is synthetic. The choice of distinctions and their application are editorial.
