# Distributed representations and local codes

Status: candidate anchor entry

## Orientation

A local code assigns an item to a dedicated unit. A distributed code represents it through a pattern across units that may participate in several representations. In connectionist models, activation patterns and learned weights play different roles. A model can suggest hypotheses about neural coding without establishing a one-to-one correspondence between artificial units and neurons.

**Does recognizing a concept require one unit devoted to it?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `coding-population` | Which units are being considered together? | candidate representational system |
| `activation-pattern` | What joint state varies with the item? | distributed activity |
| `unit-reuse` | Which units contribute to more than one item? | overlap among patterns |
| `stored-weights` | Which learned connections influence the response? | persistent parameters |
| `readout-contrast` | What information does the pattern add over a single unit? | diagnostic decoding comparison |

## Root factorization

```text
distributed-representation
  := candidate representational system
   x distributed activity
   x overlap among patterns
   x persistent parameters
   x diagnostic decoding comparison
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| A selective unit and a complete code | a response varies with the item | Compare the best individual unit with the joint pattern on unseen examples. Selectivity can occur within a distributed system. |

## Dependencies and stopping boundary

Recovering information from activity supports availability to a decoder. It need not show that the organism uses that readout.

## Selection procedure

**Worked example** · A toy recognizer encodes three shapes as 110, 101 and 011 across three binary units.

No single unit separates all three shapes. Each participates in two. A reader of the full pattern can recover each shape exactly.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Connectionist glossary | Test whether information resides in an individual response or a relation across responses. |

## Failure signs

A diagram treats a unit that responds to two shapes as a dedicated detector for just one.

## Cross-references

- [Model, Representation, and Simulation](model-representation-simulation.md)
- [Learning, Memory, Attention, Reasoning, and Skill](learning-memory-attention-reasoning-skill.md)
- [System Composition, Architecture, Capability, Interface, and Dependency](system-composition-dependency.md)
- [Marr’s levels of explanation](levels-of-analysis.md)

## Sources and provenance

- [Stanford Encyclopedia of Philosophy, connectionism](https://plato.stanford.edu/entries/connectionism/) · plato.stanford.edu
- [Stanford Encyclopedia of Philosophy, mental representation](https://plato.stanford.edu/entries/mental-representation/) · plato.stanford.edu
- [Inference in the brain, redundant population codes](https://pmc.ncbi.nlm.nih.gov/articles/PMC5543692/) · pmc.ncbi.nlm.nih.gov

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
