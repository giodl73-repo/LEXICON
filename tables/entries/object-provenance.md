# Provenance and historical custody

Status: candidate anchor entry

## Orientation

Object provenance reconstructs the path of a particular artifact through collections, places and hands. Physical custody, asserted ownership, loan and sale can follow different timelines. Each proposed link depends on identifying the same object.

**How did an artifact or record move across owners?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `provenance-event` | Where can the object be placed at this time? | dated transfer or documented presence |
| `object-match` | Why connect this record to this object? | identifying features and earlier descriptions |
| `historical-possession` | Who appears to have held the object? | holder, location and interval |
| `ownership-assertion` | Who claimed a right over it and on what basis? | claimant and supporting instrument |
| `provenance-gap` | Where does the documented path break? | last and next supported locations |

## Root factorization

```text
object-provenance
  := dated transfer or documented presence
   x identifying features and earlier descriptions
   x holder, location and interval
   x claimant and supporting instrument
   x last and next supported locations
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Custody and ownership | association between person and object | Check whether the instrument describes a loan, transfer or simple presence. |

## Dependencies and stopping boundary

Use the archive entry for a body of records. Here the unit is an individual object across collections. Legal title and restitution decisions require competent authorities.

## Selection procedure

**Worked example** · An inventory lists a vase in a collector's house. A loan receipt describes the same repaired rim. The inventory alone cannot establish the collector's title.

Compare object identifiers and dates, then record presence, asserted ownership and documented transfer as distinct events. Mark the unaccounted interval.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Ownership list | Connect dated holdings to an identifiable object and distinguish custody from title. |

## Failure signs

An object in a household inventory is assumed to have been purchased by that household.

## Cross-references

- [Possession, Ownership, Property Interest, Agreement, Contract, Exchange, and Transaction](possession-ownership-property-interest-agreement-contract-exchange-transaction.md)
- [Identity, Namespace, Naming, Classification, and Versioning](identity-naming-classification-versioning.md)

## Sources and provenance

- [Ownership/Collecting History · Categories for the Description of Works of Art](https://www.getty.edu/publications/categories-description-works-art/categories/object-architecture-group/23/) · getty.edu
- [Physical Characteristics, Culture, Provenance · Getty Vocabulary Editorial Guidelines](https://www.getty.edu/publications/vocabularies-editorial-guidelines/cona-guidelines/3_editorial_rules/3.6_fields/3.6.2/) · getty.edu

The example is synthetic. The comparison is an editorial application of the cited material.
