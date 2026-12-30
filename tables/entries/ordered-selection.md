# Permutations and filling distinct positions

Status: candidate anchor entry

## Orientation

For n distinct candidates filling r different positions without reuse, the first choice offers n possibilities, the next n minus one and so on for r factors. Multiply when every partial assignment has that many continuations. If reuse is unrestricted there are n choices at each position instead.

**How many assignments are possible if swapping people changes their jobs?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `position-identity` | Which slots have different roles? | labeled positions |
| `eligible-pool` | Who is available at the start? | initial options |
| `repeat-permission` | Can one choice occupy another slot? | replacement rule |
| `continuation-count` | How many choices follow a partial assignment? | branch count |
| `permutation-total` | How many distinct ordered outcomes result? | ordered selection count |

## Root factorization

```text
ordered-selection
  := labeled positions
   x initial options
   x replacement rule
   x branch count
   x ordered selection count
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Ordered and unordered selection | the same participants can appear | Swap two people and ask whether the finished outcome is different. |

## Dependencies and stopping boundary

Eligibility constraints may change the number of continuations by branch. In that case count complete branches separately.

## Selection procedure

**Worked example** · Four volunteers can serve as reader and recorder. Nobody may take both roles.

There are four choices for reader and three remaining choices for recorder, giving twelve assignments. Swapping roles makes a new assignment.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Factorial chart | Locate the precise step at which the available choices decrease. |

## Failure signs

An organizer multiplies four by four after banning double duty.

## Cross-references

- [Cardinality, Ordinality, Rank, Index, Relationship Cardinality, and Ordinal Scale Value](cardinality-ordinality-rank-index-relationship-cardinality-ordinal-scale-value.md)
- [Mathematical Set, Collection, Membership, Relation, Function, and Structure](mathematical-set-collection-membership-relation-function-structure.md)
- [Coordinated Work: Plan, Task, Milestone, Workflow, Coordination, and Recovery](coordinated-work.md)
- [Combinations and the order that disappears](unordered-selection.md)

## Sources and provenance

- [Penn State, counting techniques](https://online.stat.psu.edu/stat414/Lesson03) · online.stat.psu.edu
- [OpenStax, contemporary mathematics formula review](https://openstax.org/books/contemporary-mathematics/pages/7-formula-review) · openstax.org
- [Levin, Discrete Mathematics](https://discrete.openmathbooks.org/pdfs/dmoi.pdf) · discrete.openmathbooks.org

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
