# Quantifier order and shared witnesses

Status: candidate anchor entry

## Orientation

With “for every visitor there exists a guide,” a different person can satisfy the requirement for each visitor. With “there exists a guide for every visitor,” the single choice precedes the coverage test. Write the order before looking for a witness. Keep fixed what it means for a guide to serve a visitor.

**Does every visitor having a guide mean one guide can serve them all?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `choice-ranges` | Which visitors and guides are eligible? | ranges of the variables |
| `choice-dependence` | May the choice change with each visitor? | dependence on an earlier variable |
| `individual-witness` | Who can serve this particular visitor? | local witness |
| `common-witness` | Is there one choice covering the entire group? | uniform witness |
| `scope-separator` | What arrangement separates the two readings? | countermodel to interchange |

## Root factorization

```text
quantifier-order
  := ranges of the variables
   x dependence on an earlier variable
   x local witness
   x uniform witness
   x countermodel to interchange
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Everyone has someone and someone serves everyone | every need can be served | Compare the lists of candidates. Nonempty lists may have an empty intersection. |

## Dependencies and stopping boundary

A scheduling claim may require simultaneous capacity too. Quantifier order alone states which choices may depend on which others.

## Selection procedure

**Worked example** · Rae speaks only with Lin. Jay speaks only with Kim.

Each visitor has an interpreter. The two lists share nobody, so one interpreter cannot cover both under these assignments.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Quantifier notation | Expose when two local choices have silently become a shared one. |

## Failure signs

A coordinator assigns one translator after checking only that every visitor has a match.

## Cross-references

- [Ambiguity and vagueness](ambiguity-vagueness.md)
- [Mathematical Set, Collection, Membership, Relation, Function, and Structure](mathematical-set-collection-membership-relation-function-structure.md)
- [Quantifier scope and negation](quantifier-scope.md)
- [Universal statements about an empty class](empty-restriction.md)

## Sources and provenance

- [Open Logic, ambiguity](https://forallx.openlogicproject.org/bookml/Ch29.html) · forallx.openlogicproject.org
- [Northeastern, quantifiers and negation](https://www.khoury.northeastern.edu/home/vip/teach/DiscreteMathACC/html/Honors/m300Quantifiers.pdf) · www.khoury.northeastern.edu
- [Stanford Encyclopedia of Philosophy, quantification](https://plato.stanford.edu/entries/quantification/) · plato.stanford.edu

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
