# Unique existence and different names

Status: candidate anchor entry

## Orientation

Establish that something fits. Then show that any two objects meeting the description must be identical. Two descriptions or names can identify the same thing. Conversely, finding one example leaves open the possibility of a second. A proof of at most one can also hold when nothing qualifies.

**How do I show that just one object fits a description?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `candidate-domain` | Which objects could satisfy the description? | domain of search |
| `existence-witness` | What object is known to fit? | positive instance |
| `uniqueness-argument` | Why must any two qualifying objects coincide? | identity proof |
| `alias-collapse` | Do distinct descriptions name a single object? | co-reference evidence |
| `uniqueness-failure` | What would establish a second distinct instance? | counterexample to uniqueness |

## Root factorization

```text
unique-existence
  := domain of search
   x positive instance
   x identity proof
   x co-reference evidence
   x counterexample to uniqueness
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| At most one and exactly one | no distinct pair can qualify | Check for an actual witness after establishing uniqueness. |

## Dependencies and stopping boundary

A database key can enforce unique row values. Unique existence concerns the objects described, which may appear under several identifiers.

## Selection procedure

**Worked example** · A register lists a prizewinner by pen name and legal name. The award file links both names to one person.

If the register is complete, count one winner. Preserve both name forms so the identity finding remains checkable.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Quantifier definition | Distinguish a second label from a second witness. |

## Failure signs

A catalogue counts two discoverers from the title page and the signature of the same author.

## Cross-references

- [Cardinality, Ordinality, Rank, Index, Relationship Cardinality, and Ordinal Scale Value](cardinality-ordinality-rank-index-relationship-cardinality-ordinal-scale-value.md)
- [Identity, Namespace, Naming, Classification, and Versioning](identity-naming-classification-versioning.md)
- [Mathematical Set, Collection, Membership, Relation, Function, and Structure](mathematical-set-collection-membership-relation-function-structure.md)
- [Quantifier order and shared witnesses](quantifier-order.md)

## Sources and provenance

- [Stanford Encyclopedia of Philosophy, quantification](https://plato.stanford.edu/entries/quantification/) · plato.stanford.edu
- [Open Logic, first-order logic](https://forallx.openlogicproject.org/bookml/Ch23.html) · forallx.openlogicproject.org
- [Open Logic, forall x Calgary](https://forallx.openlogicproject.org/forallxyyc.html) · forallx.openlogicproject.org

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
