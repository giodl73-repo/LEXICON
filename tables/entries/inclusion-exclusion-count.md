# Inclusion and exclusion in overlapping counts

Status: candidate anchor entry

## Orientation

Add the two membership counts and subtract the intersection once. A person in both lists was counted twice. With three groups, subtract all three pairwise intersections and add the triple intersection back once. Verify that the lists identify the same units over the same period.

**How many people belong to at least one group if some belong to both?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `union-target` | Which memberships qualify for the combined total? | at least one qualifying set |
| `list-inclusion` | How many members are in each set? | separate counts |
| `shared-members` | Which identities appear in both sets? | intersection |
| `overlap-adjustment` | How many excess appearances must be removed? | duplicate correction |
| `higher-intersection` | Which members return after too many subtractions? | higher-order correction |

## Root factorization

```text
inclusion-exclusion-count
  := at least one qualifying set
   x separate counts
   x intersection
   x duplicate correction
   x higher-order correction
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Adding counts and counting a union | several groups contribute | Check the number of times a shared member appears in the sum. A union credits that identity once. |

## Dependencies and stopping boundary

A linking method establishes which names refer to the same person. Inclusion and exclusion assumes that the intersections are known.

## Selection procedure

**Worked example** · A choir has 20 people and an orchestra 15. Six people belong to both.

The joint list contains 29 people. For a three-club calculation verify whether the pairwise counts already include members of all three.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Membership totals | Connect the correction term to a specific double count. |

## Failure signs

The treasurer orders a separate badge for every appearance of a name.

## Cross-references

- [Mathematical Set, Collection, Membership, Relation, Function, and Structure](mathematical-set-collection-membership-relation-function-structure.md)
- [Cardinality, Ordinality, Rank, Index, Relationship Cardinality, and Ordinal Scale Value](cardinality-ordinality-rank-index-relationship-cardinality-ordinal-scale-value.md)
- [Record deduplication and the unit to preserve](record-deduplication.md)
- [Combinations and the order that disappears](unordered-selection.md)

## Sources and provenance

- [Levin, Discrete Mathematics](https://discrete.openmathbooks.org/pdfs/dmoi.pdf) · discrete.openmathbooks.org
- [Levin, counting by inclusion and exclusion](https://discrete.openmathbooks.org/dmoi4/sec_advPIE.html) · discrete.openmathbooks.org

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
