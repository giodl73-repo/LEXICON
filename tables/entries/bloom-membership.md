# Bloom filters and one-sided membership

Status: candidate anchor entry

## Orientation

A standard insertion-only Bloom filter sets several bits for each key. A lookup checks those same positions. One clear bit proves absence from the inserted set. Other keys can jointly set all the positions for a new key, so a positive answer needs confirmation when false positives matter.

**When can a filter rule out a previous visit?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `filter-population` | Which keys have actually been inserted? | represented set |
| `bit-probes` | Which positions does this key require? | probe set |
| `negative-guarantee` | What follows from a clear bit? | definite exclusion under complete insertion |
| `filter-collision` | Can unrelated insertions set every required bit? | false positive mechanism |
| `filter-reset` | When did the current record begin? | history preserved by updates |

## Root factorization

```text
bloom-membership
  := represented set
   x probe set
   x definite exclusion under complete insertion
   x false positive mechanism
   x history preserved by updates
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Possible match and confirmed match | all queried positions are set | Look up the full key when other insertions could explain the same bits. |

## Dependencies and stopping boundary

A classifier threshold trades errors in both directions. This absence guarantee relies on inserting every key and keeping its bits.

## Selection procedure

**Worked example** · Elm sets positions 2 and 6. Oak sets 3 and 7. Ash tests 2 and 7.

Ash appears possible without ever being added. A query for 1 and 7 instead finds a clear bit at 1 and can skip the full lookup.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Membership glossary | Specify which side of a filter result is conclusive. |

## Failure signs

A library refuses a new reader because a short filter says the name may have appeared.

## Cross-references

- [Mathematical Set, Collection, Membership, Relation, Function, and Structure](mathematical-set-collection-membership-relation-function-structure.md)
- [Classification threshold and confusion matrix](classification-threshold.md)
- [Retrieval precision and recall](retrieval-effectiveness.md)
- [Remembered keys and the reverse Bloom question](bounded-key-cache.md)

## Sources and provenance

- [Stanford, approximate membership](https://web.stanford.edu/class/archive/cs/cs106b/cs106b.1206/lectures/esoteric-data-structures/) · web.stanford.edu
- [Redis, probabilistic structures](https://redis.io/docs/latest/stack/bloom/) · redis.io

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
