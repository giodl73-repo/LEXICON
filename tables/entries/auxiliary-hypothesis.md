# Auxiliary hypothesis and the scope of a failed test

Status: candidate anchor entry

## Orientation

A test often joins a focal hypothesis with initial conditions, a measurement model and auxiliary assumptions. A conflict with a strict consequence challenges that combination. Locating the failure within it requires additional evidence.

**Which assumptions must accompany a hypothesis before it predicts an observation?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `focal-hypothesis` | Which proposition motivates the test? | claim under examination |
| `auxiliary-premise` | What else must hold for this prediction? | additional bridge from claim to observation |
| `auxiliary-hypothesis-background-condition` | Which circumstances delimit the prediction? | state assumed for the test |
| `joint-consequence` | What outcome follows if all premises hold? | prediction conditional on the combined premises |
| `independent-auxiliary-test` | How could the bridge assumption be checked on its own? | separate evidence about a supporting premise |

## Root factorization

```text
auxiliary-hypothesis
  := claim under examination
   x additional bridge from claim to observation
   x state assumed for the test
   x prediction conditional on the combined premises
   x separate evidence about a supporting premise
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Failure of a prediction and rejection of a focal hypothesis | an unexpected outcome | List the supporting premises and test a contested one separately before assigning the conflict. |

## Dependencies and stopping boundary

A defeater can undermine an inference. This entry reconstructs the package of assumptions responsible for a prediction. It gives no automatic rule for deciding which premise to revise.

## Selection procedure

**Worked example** · A clock model predicts two chimes. The test also assumes that the recording spans the entire hour. Only one chime appears in the file.

Verify the recording interval before proposing a change to the clock model.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Hypothesis statement | Recover the assumptions that make a test informative. |

## Failure signs

Every mismatch is charged to the most visible hypothesis even if a recording condition is unknown.

## Cross-references

- [Counterexample and defeating condition](counterexamples-defeaters.md)
- [Inference, Deduction, Induction, Abduction, and Analogy](inference-deduction-induction-abduction-analogy.md)
- [Empirical underdetermination and discriminating observations](empirical-underdetermination.md)

## Sources and provenance

- [Underdetermination of Scientific Theory](https://plato.stanford.edu/entries/scientific-underdetermination/index.html) · plato.stanford.edu
- [Theory and Observation in Science](https://plato.stanford.edu/entries/science-theory-observation/) · plato.stanford.edu

The example is synthetic. The choice of distinctions and their application are editorial.
