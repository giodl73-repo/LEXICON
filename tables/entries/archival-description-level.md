# Finding aids and the level of description

Status: candidate anchor entry

## Orientation

Finding aids can describe a whole collection, its series, folders and individual items. A range at one level summarizes a group. Applying it to a particular letter requires a link to the item and evidence of the relevant kind of date.

**Does the date range in a finding aid date this individual letter?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `finding-aid-level` | Which unit has its own entry? | level carrying the statement |
| `archival-parent` | How is the requested unit nested? | links to enclosing descriptions |
| `scope-note` | What does the description promise to cover? | limits of the descriptive note |
| `item-evidence` | What directly identifies the particular item? | local evidence for the assertion |
| `description-exception` | What varies within the parent group? | exceptions to inheritance |

## Root factorization

```text
archival-description-level
  := level carrying the statement
   x links to enclosing descriptions
   x limits of the descriptive note
   x local evidence for the assertion
   x exceptions to inheritance
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Collection range and item date | a date appears beside a title | Read the heading level and check for an item-specific statement. |

## Dependencies and stopping boundary

Metadata scope governs inheritance in general. Archival hierarchy introduces several intermediate units and may stop at a box. A missing item entry does not prove absence.

## Selection procedure

**Worked example** · The series spans 1910 to 1925. Folder six contains undated postcards and one card marked 1918.

Give the marked card its own date. Retain the broader range as series context.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Finding aid excerpt | Locate the lowest level that supports the reader's exact claim. |

## Failure signs

A collection's opening year is assigned to every letter.

## Cross-references

- [Metadata assertion and description granularity](metadata-scope.md)
- [Archive custody and archival provenance](archival-provenance.md)
- [Indexing and retrieval unit](indexing-retrieval-unit.md)
- [Archival series and the reason records belong together](archival-series.md)

## Sources and provenance

- [SAA Dictionary: finding aid](https://dictionary.archivists.org/entry/finding-aid.html) · dictionary.archivists.org
- [SAA Dictionary: multilevel description](https://dictionary.archivists.org/entry/multilevel-description.html) · dictionary.archivists.org
- [Finding Aid Type, National Archives](https://www.archives.gov/research/catalog/lcdrg/elements/finding-aid-type) · www.archives.gov

The example is synthetic. The choice of distinctions and their application are editorial.
