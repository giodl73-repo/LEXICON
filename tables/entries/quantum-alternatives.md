# Quantum probability and indistinguishable alternatives

Status: candidate anchor entry

## Orientation

For coherent alternatives leading to the same final outcome without a distinguishing record, quantum mechanics adds complex probability amplitudes and takes the squared magnitude. Relative phase creates an interference term. For alternatives tagged by orthogonal records and summed over the unread tags, the cross term vanishes. The resulting probabilities for distinct recorded outcomes follow ordinary addition.

**Why can opening a second route reduce the chance of detection?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `detection-outcome` | Which final result is held fixed? | common measurement outcome |
| `path-amplitude` | What complex contribution comes from each route? | probability amplitude |
| `coherent-sum` | Which contributions must be combined before squaring? | indistinguishable alternatives |
| `interference-term` | How does relative phase change the probability? | cross term in squared magnitude |
| `path-record` | Could the final records distinguish the alternatives? | which-path information |

## Root factorization

```text
quantum-alternatives
  := common measurement outcome
   x probability amplitude
   x indistinguishable alternatives
   x cross term in squared magnitude
   x which-path information
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Adding probabilities and adding amplitudes | several routes lead to a result | Check the physical records and coherence before choosing which quantities to add. |

## Dependencies and stopping boundary

This comparison concerns amplitudes in a specified experiment. It does not replace the ordinary probability rules for mutually exclusive measurement records.

## Selection procedure

**Worked example** · At one detector two coherent path contributions are 0.3 and minus 0.3 in a simple real-valued example.

The sum vanishes, so the probability at this detector is zero. An incoherent sum of the separate squared magnitudes would give 0.18. Other outcomes account for the remaining probability.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Probability rule | Locate the stage at which the choice of experiment changes the calculation. |

## Failure signs

A calculation adds two single-path probabilities even though the two-path experiment retains phase coherence.

## Cross-references

- [Probability, Risk, and Uncertainty](probability-risk-uncertainty.md)
- [Periodic and Wave Quantity](periodic-wave-quantity.md)
- [Model, Representation, and Simulation](model-representation-simulation.md)
- [Superposition, cancellation and nodes](wave-superposition.md)

## Sources and provenance

- [OpenStax, probability and electron interference](https://openstax.org/books/college-physics-ap-courses-2e/pages/29-7-probability-the-heisenberg-uncertainty-principle) · openstax.org
- [Feynman Lectures, probability amplitudes](https://www.feynmanlectures.caltech.edu/III_03.html) · www.feynmanlectures.caltech.edu

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
