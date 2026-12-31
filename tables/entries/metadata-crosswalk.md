# Metadata crosswalks and loss of meaning

Status: candidate anchor entry

## Orientation

A crosswalk relates elements or values in one scheme to those in another. A mapping can merge fields, split a value or require a transformation. Compare definitions, repeatability and qualifiers before expecting a return conversion to restore the source.

**What information survives a mapping between description schemes?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `source-property` | What does the value describe in the source? | meaning of the original element |
| `destination-property` | What will the destination claim? | element receiving the value |
| `mapping-cardinality` | Does the mapping collapse several distinctions? | number of fields connected on each side |
| `value-transformation` | How are units, vocabularies or dates translated? | rule for rewriting content |
| `round-trip-loss` | What has to be retained outside the simple mapping? | detail that cannot be recovered from the destination |

## Root factorization

```text
metadata-crosswalk
  := meaning of the original element
   x element receiving the value
   x number of fields connected on each side
   x rule for rewriting content
   x detail that cannot be recovered from the destination
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Field correspondence and equivalence | connections between two descriptions | Check whether a reader can reconstruct the original distinction after conversion. |

## Dependencies and stopping boundary

Metadata scope asks which entity a field describes. A crosswalk asks how that assertion moves between schemes. The destination can be valid and less informative.

## Selection procedure

**Worked example** · An archive stores creation date and publication date separately. An export puts both in one repeatable date field without roles.

The dates survive. A later reader cannot assign their original roles from the export alone.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Import specification | Map two source records that differ only in a qualifier and compare the results. |

## Failure signs

An import is declared lossless because every source field produced some output.

## Cross-references

- [Metadata assertion and description granularity](metadata-scope.md)
- [Dataset documentation and documentation scope](dataset-documentation.md)
- [Identity, Namespace, Naming, Classification, and Versioning](identity-naming-classification-versioning.md)
- [Data citation, versions and subsets](data-version-citation.md)

## Sources and provenance

- [Library of Congress, Dublin Core to MARC crosswalk](https://loc.gov/marc/dccross.html) · loc.gov
- [Dublin Core Metadata Initiative, metadata and application profiles](https://www.dublincore.org/specifications/dctap/talking-about-metadata/) · www.dublincore.org

The example is synthetic. The choice of distinctions and their application are editorial.
