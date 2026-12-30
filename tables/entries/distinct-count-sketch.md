# Distinct-count sketches and membership lists

Status: candidate anchor entry

## Orientation

A cardinality sketch such as HyperLogLog summarizes patterns in hashed identifiers across many registers. Repeated insertion of the same identifier need not increase its estimate. Compatible sketches can combine their register summaries for a union. The result estimates distinct keys without retaining a list of them.

**Can a small counter tell me how many different visitors came?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `distinct-key` | Which events should contribute only once? | unit of uniqueness |
| `sketch-register` | What extreme pattern is retained for a bucket? | compressed evidence |
| `union-sketch` | Which summaries share a compatible update rule? | mergeable registers |
| `cardinality-estimate` | What number is inferred from the pattern? | estimated distinct total |
| `sketch-uncertainty` | How much approximation can the task tolerate? | accuracy requirement |

## Root factorization

```text
distinct-count-sketch
  := unit of uniqueness
   x compressed evidence
   x mergeable registers
   x estimated distinct total
   x accuracy requirement
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Distinct total and list of visitors | a count of different keys | Try retrieving one of the keys. An estimate can survive loss of the roster. |

## Dependencies and stopping boundary

The sketch estimates keys. Several keys may belong to one person. Its statistical error also differs from a failure to identify people.

## Selection procedure

**Worked example** · Two branches report 60 and 50 different cards. Some borrowers use both branches.

Merge compatible sketches of card IDs and estimate the union. Adding 60 and 50 counts shared cards twice.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Counter specification | Separate uncertainty in the total from the absence of individual records. |

## Failure signs

A coordinator promises to contact every visitor using only the distinct-count summary.

## Cross-references

- [Cardinality, Ordinality, Rank, Index, Relationship Cardinality, and Ordinal Scale Value](cardinality-ordinality-rank-index-relationship-cardinality-ordinal-scale-value.md)
- [Population, Sample, Estimand, Estimate, and Generalization](sampling-generalization.md)
- [Record deduplication and the unit to preserve](record-deduplication.md)
- [Bloom filters and one-sided membership](bloom-membership.md)

## Sources and provenance

- [Redis, HyperLogLog](https://redis.io/docs/latest/data-types/probabilistic/hyperloglogs/) · redis.io
- [LogLog counting of distinct elements](https://people.cs.umass.edu/~cmusco/CS514F22/slides/lecture8/lecture8Annotated.pdf) · people.cs.umass.edu

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
