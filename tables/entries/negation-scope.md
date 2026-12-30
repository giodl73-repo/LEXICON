# Negation scope and De Morgan’s laws

Status: candidate anchor entry

## Orientation

Negating a conjunction excludes the case where both parts are true. At least one must be false. Negating an inclusive disjunction requires both parts to be false. Moving the negation inward swaps AND and OR and negates each component. The placement of brackets matters.

**Does “not both” mean “neither”?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `negated-span` | Which expression falls under the negative? | scope boundary |
| `negated-conjunction` | Is simultaneous truth excluded? | at least one false component |
| `negated-disjunction` | Is even one true component excluded? | both components false |
| `distributed-negative` | How does the connective change inside the brackets? | De Morgan transformation |
| `mixed-row` | What happens when exactly one claim holds? | distinguishing valuation |

## Root factorization

```text
negation-scope
  := scope boundary
   x at least one false component
   x both components false
   x De Morgan transformation
   x distinguishing valuation
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Not both and neither | the joint affirmative case fails | Try a true first part and a false second. Not both survives while neither fails. |

## Dependencies and stopping boundary

Ambiguous speech may need clarification before applying a truth table. These equivalences assume ordinary classical truth functions.

## Selection procedure

**Worked example** · A booking rule says the hall and stage cannot both be closed. The stage remains open while the hall closes.

The mixed row is permitted. Rewriting the rule as neither can close would forbid the repair.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Logic equivalence list | Use a single counterexample to catch a misplaced negative. |

## Failure signs

A prohibition on simultaneous leave becomes a ban on any leave.

## Cross-references

- [Ambiguity and vagueness](ambiguity-vagueness.md)
- [Statement, Proposition, Premise, Conclusion, and Argument](statement-proposition-premise-conclusion-argument.md)
- [Counterexample and defeating condition](counterexamples-defeaters.md)
- [Inclusive or, exclusive or and unless](inclusive-disjunction.md)

## Sources and provenance

- [Open Logic, truth-functional connectives](https://forallx.openlogicproject.org/bookml/Ch5.html) · forallx.openlogicproject.org
- [Open Logic, semantic concepts](https://forallx.openlogicproject.org/bookml/Ch12.html) · forallx.openlogicproject.org
- [Fordham, structures of computer science](https://www.dsm.fordham.edu/~agw/structures/handouts/ch03.pdf) · www.dsm.fordham.edu

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
