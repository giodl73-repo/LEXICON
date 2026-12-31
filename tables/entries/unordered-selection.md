# Combinations and the order that disappears

Status: candidate anchor entry

## Orientation

Count ordered selections of distinct members. Each group of r distinct people appears in r factorial orders. Dividing by that factor gives the number of r-member subsets of an n-member set, often written n choose r. Check whether the final group really discards position.

**How many teams can be made if it makes no difference who was picked first?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `group-size` | How many distinct members belong to one result? | subset size |
| `order-invariance` | Does a different pick sequence leave the same group? | unordered identity |
| `internal-orders` | How many permutations describe one group? | multiplicity per subset |
| `combination-total` | How many subsets survive deduplication? | combination count |
| `complement-selection` | Can choosing those left out describe the same result? | complement symmetry |

## Root factorization

```text
unordered-selection
  := subset size
   x unordered identity
   x multiplicity per subset
   x combination count
   x complement symmetry
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Committee and ranked slate | each names a set of people | Inspect whether changing the order reallocates a role or leaves the committee untouched. |

## Dependencies and stopping boundary

Counting possible samples does not establish equal chances of drawing them. Repeated elements require another counting convention.

## Selection procedure

**Worked example** · From five singers choose three for an unranked trio. There are sixty ordered picks and six orders for any trio.

Divide sixty by six to get ten trios. Choosing the two people left out gives the same ten possibilities.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Binomial coefficient | Show what the factorial divisor removes and when it is unjustified. |

## Failure signs

A team counts the same three singers again whenever a different name heads the sign-up sheet.

## Cross-references

- [Mathematical Set, Collection, Membership, Relation, Function, and Structure](mathematical-set-collection-membership-relation-function-structure.md)
- [Cardinality, Ordinality, Rank, Index, Relationship Cardinality, and Ordinal Scale Value](cardinality-ordinality-rank-index-relationship-cardinality-ordinal-scale-value.md)
- [Population, Sample, Estimand, Estimate, and Generalization](sampling-generalization.md)
- [Permutations and filling distinct positions](ordered-selection.md)

## Sources and provenance

- [Penn State, counting techniques](https://online.stat.psu.edu/stat414/Lesson03) · online.stat.psu.edu
- [OpenStax, contemporary mathematics formula review](https://openstax.org/books/contemporary-mathematics/pages/7-formula-review) · openstax.org
- [Levin, Discrete Mathematics](https://discrete.openmathbooks.org/pdfs/dmoi.pdf) · discrete.openmathbooks.org

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
