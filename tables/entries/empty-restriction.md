# Universal statements about an empty class

Status: candidate anchor entry

## Orientation

In classical first-order logic “every late return was fined” says there is no late return without a fine. With no late returns this is vacuously true. An additional existential statement is needed to infer that anyone paid. An empty restricted class can occur in a nonempty universe.

**Can all late returns be fined if there were no late returns?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `universe-of-discourse` | Which objects can be considered at all? | background domain |
| `restricted-class` | Which objects meet the qualifying description? | restriction on the universal |
| `universal-violation` | Does any qualifying object lack the property? | counterexample search |
| `existential-import` | Does the assertion require an instance? | existence commitment |
| `vacuous-universal` | What happens if no object qualifies? | truth under empty restriction |

## Root factorization

```text
empty-restriction
  := background domain
   x restriction on the universal
   x counterexample search
   x existence commitment
   x truth under empty restriction
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Every and some | a property attributed to a class | Empty the class. A universal with an empty restriction has no counterexample while the existential has no witness. |

## Dependencies and stopping boundary

Ordinary conversation can suggest that the class has members. Say explicitly whether the formal analysis includes that suggestion.

## Selection procedure

**Worked example** · The log contains five returns. Every one was on time. A report says all overdue items were fined.

The formal universal passes. Add a separate count of overdue items before concluding that the system issued even one fine.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Universal rule | Show why a perfect compliance statement can supply no example of enforcement. |

## Failure signs

An empty incident register is offered as evidence that sanctions were actually applied.

## Cross-references

- [Consistency, Contradiction, Satisfiability, and Completeness](consistency-contradiction-satisfiability-completeness.md)
- [Counterexample and defeating condition](counterexamples-defeaters.md)
- [Mathematical Set, Collection, Membership, Relation, Function, and Structure](mathematical-set-collection-membership-relation-function-structure.md)
- [Existential elimination and naming a witness](existential-elimination.md)

## Sources and provenance

- [Stanford Encyclopedia of Philosophy, quantification](https://plato.stanford.edu/entries/quantification/) · plato.stanford.edu
- [Open Logic, first-order logic](https://forallx.openlogicproject.org/bookml/Ch23.html) · forallx.openlogicproject.org
- [Open Logic, forall x Calgary](https://forallx.openlogicproject.org/forallxyyc.html) · forallx.openlogicproject.org

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
