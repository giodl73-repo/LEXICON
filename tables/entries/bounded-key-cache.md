# Remembered keys and the reverse Bloom question

Status: candidate anchor entry

## Orientation

Keep a bounded table of whole keys. Map each arrival to a slot, compare the stored key before replacing it, and require exact equality in an occupied slot for a hit. This simple reverse Bloom design can forget old keys through replacement. It cannot invent a previous match if keys are stable and fully compared.

**Can I recognize repeats without ever calling a new key old?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `cache-identity` | What counts as the same arrival? | key equality contract |
| `slot-selection` | Which entries compete for one location? | placement rule |
| `retained-hit` | Does a complete earlier key match the arrival? | positive evidence of a repeat |
| `cache-eviction` | Which earlier key lost its place? | replacement history |
| `forgotten-repeat` | Can a genuine repeat return after eviction? | possible false negative |

## Root factorization

```text
bounded-key-cache
  := key equality contract
   x placement rule
   x positive evidence of a repeat
   x replacement history
   x possible false negative
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Shared slot and repeated key | the same storage location | Check the whole stored key before replacement. A slot match alone proves nothing about identity. |

## Dependencies and stopping boundary

Deduplication decides which record survives. A cache hit supplies evidence of a prior key. It says little about how many copies exist.

## Selection procedure

**Worked example** · Keys birch and alder map to one slot. The stream is birch, alder, birch.

Each arrival misses. Alder displaced the first birch. A fourth arrival of birch immediately afterward would hit.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Data structure comparison | Trade forgotten repeats for reliable positive identifications. |

## Failure signs

A short fingerprint replaces the whole key and an accidental tie is reported as a proved repeat.

## Cross-references

- [Record deduplication and the unit to preserve](record-deduplication.md)
- [Identity, Namespace, Naming, Classification, and Versioning](identity-naming-classification-versioning.md)
- [Mathematical Set, Collection, Membership, Relation, Function, and Structure](mathematical-set-collection-membership-relation-function-structure.md)
- [Bloom filters and one-sided membership](bloom-membership.md)

## Sources and provenance

- [Virginia, direct-mapped caches](https://www.cs.virginia.edu/~cr4bd/3130/S2026/readings/cache.html) · www.cs.virginia.edu
- [Stream processing with bounded memory](https://bravenewgeek.com/stream-processing-and-probabilistic-methods/) · bravenewgeek.com

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
