# Silent witnesses in a critical apparatus

Status: candidate anchor entry

## Orientation

An apparatus may name witnesses for all reported readings or list only departures from the reading in the text. A missing siglum becomes informative only within the editor's inclusion rule and the witness's surviving extent.

**If the note omits a manuscript, does it agree with the printed reading?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `witness-roster` | Which copies does this portion cover? | witnesses in scope at the passage |
| `reporting-convention` | What does the editor leave implicit? | rule for reporting agreement |
| `witness-extent` | Does the copy contain this passage? | local survival of the text |
| `unlisted-reading` | What follows from the absent label? | conditional inference from silence |
| `apparatus-selection` | Could an editor have ignored this difference? | excluded types of variation |

## Root factorization

```text
apparatus-silence
  := witnesses in scope at the passage
   x rule for reporting agreement
   x local survival of the text
   x conditional inference from silence
   x excluded types of variation
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Unreported agreement and unavailable text | a siglum is absent | Verify local coverage and the rule for reporting differences. |

## Dependencies and stopping boundary

A critical edition can provide a guide to its notes. Applying it to one witness requires checking for a gap, an exception or a changed reporting rule.

## Selection procedure

**Worked example** · The introduction says all word substitutions are reported. Copy R is absent from a note about a changed verb but lacks the relevant leaf.

Exclude R from the agreeing witnesses at this line.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| List of variants | Account for the missing names before counting support. |

## Failure signs

Every unlisted copy is added to the majority.

## Cross-references

- [Critical edition and editorial apparatus](critical-edition.md)
- [Textual witness and variant](textual-variant.md)
- [Archival silence and survival bias](archival-silence.md)
- [Supplied text and the basis for a restoration](textual-supplement.md)

## Sources and provenance

- [TEI Guidelines, critical apparatus](https://tei-c.org/release/doc/tei-p5-doc/en/Guidelines.pdf#page=516) · tei-c.org
- [Handbook of Stemmatology, editions](https://www.degruyterbrill.com/document/doi/10.1515/9783110684384-007/html) · www.degruyterbrill.com

The example is synthetic. The choice of distinctions and their application are editorial.
