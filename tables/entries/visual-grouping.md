# Visual grouping by proximity and similarity

Status: candidate anchor entry

## Orientation

Elements can appear grouped by closeness, common color, shape or connection. When spacing suggests rows and color suggests columns, the perceived sets become an empirical question for that arrangement.

**Which labels appear to belong to each other?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `layout-element` | What counts as one mark? | item being grouped |
| `proximity-cue` | Which gaps are smallest? | spacing between neighboring items |
| `similarity-cue` | Which marks share a treatment? | common feature across items |
| `grouping-conflict` | Do two cues imply different sets? | rival partitions of the same display |
| `reported-group` | Which items did a reader join? | membership suggested by a viewer |

## Root factorization

```text
visual-grouping
  := item being grouped
   x spacing between neighboring items
   x common feature across items
   x rival partitions of the same display
   x membership suggested by a viewer
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Grouping and hierarchy | an arrangement guides reading | Ask which items belong together before asking which matters most. |

## Dependencies and stopping boundary

A repeating pattern supplies a possible unit. A visual group depends on the surrounding marks and viewing conditions.

## Selection procedure

**Worked example** · A grid uses narrow vertical gaps and alternating row colors. The first reader circles columns.

Record the grouping under both cues. Change one gap before attributing the result to spacing.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Component diagram | Test rival partitions on the same marks. |

## Failure signs

Every pair of blue labels is assumed to form a group regardless of spacing.

## Cross-references

- [Pattern, Regularity, Motif, Template, and Pattern Formation](pattern-regularity-motif-template-pattern-formation.md)
- [Color scales and the meaning of a legend](color-scale.md)
- [Design prototype and critique](design-prototype.md)
- [Visual hierarchy and intended reading order](visual-hierarchy.md)

## Sources and provenance

- [Proximity Principle in Visual Design - NN/G](https://www.nngroup.com/articles/gestalt-proximity/) · www.nngroup.com
- [5.6 Gestalt Principles of Perception - Psychology 2e, OpenStax](https://openstax.org/books/psychology-2e/pages/5-6-gestalt-principles-of-perception) · openstax.org

The example is synthetic. The choice of distinctions and their application are editorial.
