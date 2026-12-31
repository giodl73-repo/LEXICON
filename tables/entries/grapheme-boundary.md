# Grapheme clusters and editing boundaries

Status: candidate anchor entry

## Orientation

An extended grapheme cluster groups code points by Unicode boundary rules. It approximates a user-perceived character. A base with a combining accent usually forms one cluster. Some emoji sequences do too. Editing conventions can tailor the default rules, so a cursor position needs a named segmentation policy.

**Where can a cursor move without splitting a displayed character?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `segment-input` | Which sequence does the editor receive? | ordered code points |
| `grapheme-rule` | Which boundary rules govern movement? | segmentation policy |
| `cluster-extent` | What range forms one editing unit? | extended grapheme cluster |
| `cursor-stop` | Where may a single movement land? | allowed boundary |
| `tailored-break` | What local exception changes a default stop? | documented tailoring |

## Root factorization

```text
grapheme-boundary
  := ordered code points
   x segmentation policy
   x extended grapheme cluster
   x allowed boundary
   x documented tailoring
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Grapheme cluster and glyph | something read as one shape | Observe whether the boundary rule changes when the font substitutes a ligature. Glyph counts depend on rendering. |

## Dependencies and stopping boundary

Grapheme segmentation supplies text boundaries. Line fitting also needs the font, size and available width.

## Selection procedure

**Worked example** · An editor moves through e, combining acute and x. The first keypress places the cursor before the acute.

Treat the first two code points as one cluster. The first stop after the starting position should precede x.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Character count | Use a boundary test to find a broken deletion or selection. |

## Failure signs

A backspace intended to delete a whole cluster leaves a bare letter in its place.

## Cross-references

- [OCR accuracy and the unit of error](ocr-accuracy.md)
- [Information, Data, Record, Schema, Signal, and Noise](information-data-signal-noise.md)
- [Indexing and retrieval unit](indexing-retrieval-unit.md)
- [Unicode normalization and equality](unicode-normalization.md)

## Sources and provenance

- [Unicode Standard Annex 29, text segmentation](https://www.unicode.org/reports/tr29/) · www.unicode.org
- [MDN, internationalization](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Internationalization) · developer.mozilla.org
- [MDN, string length](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/length) · developer.mozilla.org

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
