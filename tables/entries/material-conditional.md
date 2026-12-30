# Material implication and a false antecedent

Status: candidate anchor entry

## Orientation

In classical propositional logic the material conditional from P to Q excludes just the row where P is true and Q false. “P only if Q” has that direction. “P if Q” goes from Q to P. A false antecedent leaves no violation on the row. This convention alone establishes no connection of cause or relevance.

**Why can an if statement be true when its opening claim is false?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `truth-antecedent` | Which component activates the truth-table test? | antecedent assignment |
| `truth-consequent` | What is the value of the required conclusion on this row? | consequent assignment |
| `conditional-falsifier` | Which row is excluded? | true antecedent with false consequent |
| `vacuous-conditional` | What value remains when the antecedent is false? | truth by the material convention |
| `conversational-link` | What additional connection might a speaker suggest? | relevance beyond truth values |

## Root factorization

```text
material-conditional
  := antecedent assignment
   x consequent assignment
   x true antecedent with false consequent
   x truth by the material convention
   x relevance beyond truth values
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Material conditional and causal assurance | an if construction | Check whether the claim concerns one assignment of truth values or what would happen under a change. |

## Dependencies and stopping boundary

Necessary and sufficient conditions settle direction. The truth table explains the remaining rows once direction is fixed.

## Selection procedure

**Worked example** · A visitor may enter only if registered. A registered guest stays home.

Let P mean the guest enters and Q mean the guest is registered. The row with P false and Q true respects the restriction. The converse would require entry.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Connective chart | Explain the puzzling true rows without inventing an event. |

## Failure signs

A log with no visitors is taken to prove that registration causes entry.

## Cross-references

- [Necessary and sufficient conditions](necessary-sufficient-condition.md)
- [Statement, Proposition, Premise, Conclusion, and Argument](statement-proposition-premise-conclusion-argument.md)
- [Consistency, Contradiction, Satisfiability, and Completeness](consistency-contradiction-satisfiability-completeness.md)
- [Inclusive or, exclusive or and unless](inclusive-disjunction.md)

## Sources and provenance

- [Open Logic, truth-functional connectives](https://forallx.openlogicproject.org/bookml/Ch5.html) · forallx.openlogicproject.org
- [Stanford Encyclopedia of Philosophy, indicative conditionals](https://plato.stanford.edu/entries/conditionals/) · plato.stanford.edu
- [Vermont, Boolean logic](https://www.uvm.edu/~cbcafier/cs-fundamentals/05_logic/boolean_logic.html) · www.uvm.edu

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
