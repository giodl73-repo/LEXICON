# Textual witness and variant

Status: candidate anchor entry

## Orientation

A textual witness is a particular source carrying a form of a text. A variant is a difference identified by comparing readings at a specified location. A gap, illegible mark and deliberate omission require different descriptions.

**Which surviving records support a reading?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `textual-witness` | Which document carries the reading? | source identity and extent |
| `variant-locus` | Which positions are being compared? | alignment point and span |
| `attested-reading` | What can be read in each witness? | visible form and transcription method |
| `lacuna` | Where is the evidence physically incomplete? | extent and cause of missing material |
| `textual-variation` | Which differences survive the declared normalization? | comparison rule and significance |

## Root factorization

```text
textual-variant
  := source identity and extent
   x alignment point and span
   x visible form and transcription method
   x extent and cause of missing material
   x comparison rule and significance
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Missing material and omitted wording | no visible word in a location | Inspect the substrate and adjacent lines before interpreting silence. |

## Dependencies and stopping boundary

Collection identity and versioning distinguish records. Here the question is how those records support a reading at a particular textual position.

## Selection procedure

**Worked example** · One letter ends a sentence with a place name. Another has a torn corner at the corresponding position. A transcript leaves the space blank.

Record the tear and the surviving letters before classifying a shorter reading. Preserve the image reference and transcription policy.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Parallel transcript | Distinguish missing material from evidence for a shorter reading. |

## Failure signs

A tear in the page appears in the comparison as an intentional deletion.

## Cross-references

- [Collection Identity, Membership, Arrangement, and Completeness](collection-identity-membership-arrangement-completeness.md)
- [Identity, Namespace, Naming, Classification, and Versioning](identity-naming-classification-versioning.md)

## Sources and provenance

- [13 Critical Apparatus - The TEI Guidelines](https://tei-c.org/release/doc/tei-p5-doc/en/html/TC.html) · tei-c.org
- [Folger Shakespeare Library, editing Henry V](https://www.folger.edu/explore/shakespeares-works/henry-v/an-introduction-to-this-text/) · folger.edu

The example is synthetic. The comparison is an editorial application of the cited material.
