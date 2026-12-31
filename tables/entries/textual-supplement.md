# Supplied text and the basis for a restoration

Status: candidate anchor entry

## Orientation

Supplied text fills an absence in the chosen witness. It may come from another copy, a parallel passage or a conjecture. The source of the wording and the confidence in it are different annotations.

**Which letters can an editor restore from a second copy?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `damaged-span` | What cannot be read in the chosen copy? | extent of loss at this locus |
| `supply-basis` | Where did the proposed wording come from? | documented source of the addition |
| `parallel-fit` | How does the proposed reading fit this gap? | alignment of neighboring words |
| `restoring-editor` | Who is responsible for the addition? | agency behind the supplied reading |
| `restoration-certainty` | What alternatives remain possible? | confidence in the restoration |

## Root factorization

```text
textual-supplement
  := extent of loss at this locus
   x documented source of the addition
   x alignment of neighboring words
   x agency behind the supplied reading
   x confidence in the restoration
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Supplied reading and visible reading | both appear in the edited text | Mark the point where the base witness ceases to support printed letters. |

## Dependencies and stopping boundary

An edition may prefer a conjecture to a surviving reading. Identifying support for a supplement does not select the best reconstruction.

## Selection procedure

**Worked example** · The base leaf loses a name. A second copy has a name between matching clauses, and a third has a different one.

Record each supplied form with its source. Do not present the name as legible in the damaged leaf.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Clean reading text | Recover the support and responsibility behind supplied words. |

## Failure signs

A confident conjecture becomes a transcribed letter.

## Cross-references

- [Critical edition and editorial apparatus](critical-edition.md)
- [Textual witness and variant](textual-variant.md)
- [Historical reconstruction and conjecture](historical-reconstruction.md)
- [Silent witnesses in a critical apparatus](apparatus-silence.md)

## Sources and provenance

- [TEI Guidelines, correction and conjecture](https://tei-c.org/release/doc/tei-p5-doc/en/Guidelines.pdf#page=495) · tei-c.org
- [Textual Criticism and Early Chinese Manuscripts](https://www.degruyterbrill.com/de/document/doi/10.1515/9783110753301-041/html) · www.degruyterbrill.com

The example is synthetic. The choice of distinctions and their application are editorial.
