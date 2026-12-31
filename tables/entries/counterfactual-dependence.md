# Counterfactual dependence

Status: candidate anchor entry

## Orientation

A counterfactual compares an actual situation with a specified alternative. A dependence claim turns on which background conditions and fallback paths the comparison permits. A backup can mask the contribution of an actual cause.

**What baseline makes a claim about what would have happened intelligible?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `actual-history` | What occurred on the recorded path? | observed sequence |
| `counterfactual-antecedent` | What exactly is changed in the comparison? | alternative condition |
| `background-constraint` | Which features must remain stable across alternatives? | features held fixed |
| `counterfactual-consequent` | What happens to the target in that setting? | outcome under the alternative |
| `causal-preemption` | Would another process take over if the first were absent? | backup path and activation condition |

## Root factorization

```text
counterfactual-dependence
  := observed sequence
   x alternative condition
   x features held fixed
   x outcome under the alternative
   x backup path and activation condition
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Dependence of occurrence and dependence of timing | same outcome label | A backup can preserve occurrence while changing the time. |

## Dependencies and stopping boundary

Causal estimation needs a design and evidence. This entry clarifies the alternative and stability assumptions behind a dependence question.

## Selection procedure

**Worked example** · A courier delivers at noon. A standby courier would have delivered at four if the first had missed the shift. Receipt that day and receipt by one have different answers.

Specify the deadline and allow the fallback to respond according to the stated dispatch rule. Recheck the result with a different rule.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Event chronology | Change the baseline or the outcome's deadline and retest dependence. |

## Failure signs

A fallback is silently disabled in only one alternative.

## Cross-references

- [Association, Causal Effect, Influence, Mechanism, Intervention, and Attribution](causal-reasoning.md)
- [Assumption, Condition, Scenario, Case, and Feasibility](scenario-assumption-condition-case.md)

## Sources and provenance

- [Counterfactual Theories of Causation](https://plato.stanford.edu/entries/causation-counterfactual/) · plato.stanford.edu
- [Counterfactuals](https://plato.stanford.edu/entries/counterfactuals/) · plato.stanford.edu

The example is synthetic. The comparison is an editorial application of the cited material.
