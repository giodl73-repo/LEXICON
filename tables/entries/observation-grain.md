# Observation grain and composite keys

Status: candidate anchor entry

## Orientation

Observation grain describes what a row represents. In a multidimensional table, a station and date may need a variable, depth or instrument to identify a single observation. A technical row identifier can be unique while concealing repeated measurements of the same thing.

**What combination of dimensions identifies a single observation?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `row-grain` | What does one row describe? | observational unit and dimensions |
| `compound-observation-key` | Which fields identify a row together? | joint identifying fields |
| `key-collision` | Where do two records receive the same proposed key? | same key and differing records |
| `dimension-omission` | Which dimension would distinguish the observations? | unrecorded distinction between rows |
| `aggregation-grain` | Which differences survive the summary? | dimensions retained after grouping |

## Root factorization

```text
observation-grain
  := observational unit and dimensions
   x joint identifying fields
   x same key and differing records
   x unrecorded distinction between rows
   x dimensions retained after grouping
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| A unique row ID and a unique observation | a key with one occurrence per row | Test whether the key distinguishes two readings at different depths and can also expose a duplicate import. |

## Dependencies and stopping boundary

Retrieval units determine what to return. Observation grain specifies what the returned data describe. A technical key alone cannot settle whether two measurements are replicates.

## Selection procedure

**Worked example** · Two temperature records share a station, date and time. One is a surface reading and the other comes from a lower probe.

Include depth in the comparison key before searching for duplicate observations.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Column list | Identify the dimensions needed to keep observations distinct. |

## Failure signs

A duplicate-removal routine keeps whichever depth arrived first.

## Cross-references

- [Indexing and retrieval unit](indexing-retrieval-unit.md)
- [Metadata assertion and description granularity](metadata-scope.md)
- [Missing data codes and applicable populations](missing-data-codes.md)

## Sources and provenance

- [Metadata Vocabulary for Tabular Data](https://www.w3.org/TR/tabular-metadata/) · www.w3.org
- [The RDF Data Cube Vocabulary](https://www.w3.org/TR/vocab-data-cube/) · www.w3.org

The example is synthetic. The choice of distinctions and their application are editorial.
