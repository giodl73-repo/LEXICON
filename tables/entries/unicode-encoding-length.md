# Bytes, code units and Unicode code points

Status: candidate anchor entry

## Orientation

A Unicode code point is a numbered position. A transformation format encodes scalar values as sequences of code units. UTF-8 uses one to four bytes per scalar value. UTF-16 uses one or two 16-bit units. An API can return the number of those units while a file limit counts bytes.

**Why does the length of one string change across programs?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `unicode-scalar` | Which numbered value is being represented? | code point outside the surrogate range |
| `encoding-form` | Which format maps it to units? | Unicode transformation format |
| `storage-unit` | What does one position in the buffer hold? | code unit width |
| `encoded-length` | How many units make up the sequence? | storage count under a named encoding |
| `encoding-overhead` | What additional bytes enter the file total? | markers and framing |

## Root factorization

```text
unicode-encoding-length
  := code point outside the surrogate range
   x Unicode transformation format
   x code unit width
   x storage count under a named encoding
   x markers and framing
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Code point and code unit | an addressable part of text | Identify the encoding and count its units for one supplementary character. |

## Dependencies and stopping boundary

A code point need not be a whole visible symbol. A storage budget also needs any framing the system adds.

## Selection procedure

**Worked example** · The text is A followed by the musical G clef U+1D11E.

Count two code points, three UTF-16 units or five UTF-8 bytes before any framing. A limit of four bytes would reject it.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| String length property | Connect a reported length to the exact representation being limited. |

## Failure signs

A program tests a UTF-8 upload ceiling against the UTF-16 length of its input box.

## Cross-references

- [Information, Data, Record, Schema, Signal, and Noise](information-data-signal-noise.md)
- [Quantity Value, Numerical Value, Unit, Dimension, and Conversion](quantity-value-unit-conversion.md)
- [OCR accuracy and the unit of error](ocr-accuracy.md)
- [Grapheme clusters and editing boundaries](grapheme-boundary.md)

## Sources and provenance

- [Unicode Consortium, UTF encodings](https://www.unicode.org/faq/utf_bom.html) · www.unicode.org
- [MDN, string length](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/length) · developer.mozilla.org

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
