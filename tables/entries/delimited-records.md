# Delimited records and embedded line breaks

Status: candidate anchor entry

## Orientation

In a common comma-separated format, quotes can enclose a field containing commas, quotes or line breaks. A literal quote inside a quoted field is doubled. A reader has to track quoting state across physical lines to find the end of a logical record. Establish the dialect and header policy first.

**When is a line break part of a field?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `file-dialect` | Which delimiter and quoting rules apply? | declared parsing convention |
| `quoted-field` | Does the delimiter fall inside quotes? | protected field content |
| `escaped-quote` | Does the second quote represent a literal one? | escape interpretation |
| `record-break` | Which line ending closes a complete row? | logical record boundary |
| `header-treatment` | Is the first row a heading or an observation? | role of first record |

## Root factorization

```text
delimited-records
  := declared parsing convention
   x protected field content
   x escape interpretation
   x logical record boundary
   x role of first record
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Physical line and logical row | a line ending | Track whether the enclosing quoted field is still open at that position. |

## Dependencies and stopping boundary

Row grain explains what an observation represents. Parsing determines where its stored fields begin and end.

## Selection procedure

**Worked example** · A list has a header and two addresses. The first address spans two physical lines inside quotes.

Read through the quoted newline. The four lines yield one heading and two records. Splitting first on every newline creates a spurious third address.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| CSV syntax sheet | Trace a displaced column back to a single delimiter decision. |

## Failure signs

The importer assigns a street continuation its own customer number.

## Cross-references

- [Information, Data, Record, Schema, Signal, and Noise](information-data-signal-noise.md)
- [Observation grain and composite keys](observation-grain.md)
- [Data validation rules and exceptions](data-validation-rule.md)
- [Primary keys, foreign keys and referential integrity](relational-key.md)

## Sources and provenance

- [RFC 4180, common CSV format](https://www.rfc-editor.org/rfc/rfc4180.html) · www.rfc-editor.org
- [W3C, model for tabular data](https://www.w3.org/TR/tabular-data-model/) · www.w3.org

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
