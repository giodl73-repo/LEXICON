# Fruit set and retention

Status: candidate anchor entry

## Orientation

Fruit set relates developing fruits to an initial flowering cohort. A count soon after bloom may differ from the retained crop after natural drop or thinning. The date, counting unit and denominator belong with the reported fraction.

**What fraction of the original blossoms remained as fruit at the count?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `flower-denominator` | Which flowers entered the comparison? | all eligible blossoms on the marked units |
| `initial-fruit-set` | How many young fruits were recorded after bloom? | developing fruits at the first assessment |
| `fruit-drop` | Which developing fruits disappeared? | loss between successive counts |
| `retained-crop` | How many remained after the named interval? | fruits remaining at a later assessment |
| `thinning-history` | Did planned removal alter the later count? | deliberate removal and timing |

## Root factorization

```text
orchard-fruit-set
  := all eligible blossoms on the marked units
   x developing fruits at the first assessment
   x loss between successive counts
   x fruits remaining at a later assessment
   x deliberate removal and timing
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Initial set and final retention | fruit on a marked branch | Compare counts at both stages against the same original blossoms and note intervening thinning. |

## Dependencies and stopping boundary

A general proportion supplies the arithmetic. Orchard set requires a flowering cohort, a biological stage and a record of changes to that cohort.

## Selection procedure

**Worked example** · Of 200 apple blossoms, 30 show young fruits and 12 remain after thinning.

Report 15 percent at the first count and 6 percent retained per initial blossom. Twelve of thirty describes a different comparison.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Yield estimate | Retain the original blossom denominator and assessment date. |

## Failure signs

An after-thinning count is labeled as initial fruit set.

## Cross-references

- [Agricultural rotation and diversification](crop-diversification.md)
- [Comparative Quantity](comparative-quantity.md)
- [Pollination and fertilization in flowering plants](pollen-transfer.md)

## Sources and provenance

- [Pollination in Pennsylvania Apple and Cherry Orchards](https://extension.psu.edu/pollination-in-pennsylvania-apple-and-cherry-orchards) · extension.psu.edu
- [Thinning Fruit Crops in Home Fruit Plantings](https://extension.psu.edu/thinning-fruit-crops-in-home-fruit-plantings) · extension.psu.edu

The example is synthetic. The choice of distinctions and their application are editorial.
