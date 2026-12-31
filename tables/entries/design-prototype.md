# Design prototype and critique

Status: candidate anchor entry

## Orientation

A design prototype is built to investigate selected uncertainties. A critique interprets what that representation makes observable and identifies decisions it can inform. Realism along one dimension can obscure missing behavior along another.

**Which decisions can this representation actually test?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `prototype-question` | What uncertainty does the model address? | decision and competing options |
| `prototype-fidelity` | Which aspects behave like the intended design? | represented and omitted features |
| `design-trial` | What interaction is observed under which conditions? | participants, task and setting |
| `design-critique` | Which concern does the reviewer raise and why? | observations, interpretation and criteria |
| `design-iteration` | Which change would test that concern? | revision and next discriminating check |

## Root factorization

```text
design-prototype
  := decision and competing options
   x represented and omitted features
   x participants, task and setting
   x observations, interpretation and criteria
   x revision and next discriminating check
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Visual finish and functional fidelity | appearance of completion | Ask whether the action being judged is actually implemented. |

## Dependencies and stopping boundary

Models and verification describe representation and conformance. This owner links the chosen prototype, the scope of a critique and the decision about what to try next.

## Selection procedure

**Worked example** · A polished ticket machine mockup lets a traveler choose a destination. A facilitator privately handles payment and errors. The session shows little about independent recovery after a declined payment.

Record where the facilitator intervened and repeat the task with an explicit error path before judging recovery.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Prototype photograph | Tie feedback to what the representation can actually demonstrate. |

## Failure signs

A task completed with invisible assistance is counted as independent use.

## Cross-references

- [Model, Representation, and Simulation](model-representation-simulation.md)
- [Requirement, Specification, Verification, and Validation](requirement-specification-verification-validation.md)

## Sources and provenance

- [IDEO Design Kit, integrate feedback and iterate](https://www.designkit.org/methods/integrate-feedback-and-iterate.html) · designkit.org
- [IDEO Design Kit, get feedback](https://www.designkit.org/methods/get-feedback.html) · designkit.org

The example is synthetic. The comparison is an editorial application of the cited material.
