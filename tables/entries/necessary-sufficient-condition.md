# Necessary and sufficient conditions

Status: candidate anchor entry

## Orientation

A sufficient condition guarantees the stated consequence under the given assumptions. A necessary condition must hold whenever that consequence does. Both directions together give an equivalence. A counterexample must preserve the proposed antecedent while denying the consequent.

**Which way does the implication run?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `implication-direction` | Which assertion is being assumed? | ordering of condition and consequence |
| `necessary-requirement` | Does the target imply this condition? | condition without which the target cannot hold |
| `sufficient-guarantee` | Does the condition imply the target? | condition that entails the target |
| `biconditional-test` | Is the converse also established? | justification of both directions |
| `implication-countermodel` | Which case would defeat this direction? | admitted case with true antecedent and false consequent |

## Root factorization

```text
necessary-sufficient-condition
  := ordering of condition and consequence
   x condition without which the target cannot hold
   x condition that entails the target
   x justification of both directions
   x admitted case with true antecedent and false consequent
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Requirement and guarantee | restrictions on possible cases | Look for a case satisfying the requirement while failing the target. |

## Dependencies and stopping boundary

Consistency asks whether claims can hold together. Implication excludes a particular combination. A regularity observed in a finite sample alone cannot prove a universal implication.

## Selection procedure

**Worked example** · Under a club rule entry requires a ticket and a reservation. A ticket alone is necessary for entry.

A ticket holder without a reservation shows why the ticket is insufficient under the rule.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Rule commentary | Write the converse explicitly and try to construct a counterexample to it. |

## Failure signs

The manual converts every stated prerequisite into a promise of acceptance.

## Cross-references

- [Consistency, Contradiction, Satisfiability, and Completeness](consistency-contradiction-satisfiability-completeness.md)
- [Inference, Deduction, Induction, Abduction, and Analogy](inference-deduction-induction-abduction-analogy.md)
- [Counterexample and defeating condition](counterexamples-defeaters.md)
- [Overconfidence about performance and precision](overconfidence.md)

## Sources and provenance

- [Necessary and Sufficient Conditions](https://plato.stanford.edu/ENTRiES/necessary-sufficient/) · plato.stanford.edu
- [Kutztown University, logic supplement](https://faculty.kutztown.edu/mcloughl/Chapter%20One%20Logic.html) · faculty.kutztown.edu

The example is synthetic. The choice of distinctions and their application are editorial.
