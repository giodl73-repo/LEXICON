# Direction of a mapping reduction

Status: candidate anchor entry

## Orientation

A many-one reduction maps each instance of A to one instance of B with the same yes or no answer. Run a B solver after the map to decide A. For a polynomial-time reduction, also bound the time to construct the image. Difficulty arguments travel from A to B, while an algorithm for B helps with A.

**If I can turn A into B, which problem has just become easier to solve?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `reduction-origin` | Which instances arrive before translation? | domain of the original decision |
| `reduction-image` | What reaches the available solver? | constructed target instance |
| `forward-preservation` | Where does each yes instance go? | preservation of membership |
| `backward-preservation` | Could a target yes have come from a source no? | reflection of membership |
| `translation-budget` | What does it cost to construct the image? | cost of the map |

## Root factorization

```text
mapping-reduction
  := domain of the original decision
   x constructed target instance
   x preservation of membership
   x reflection of membership
   x cost of the map
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Reduction and resemblance | similar structure between problems | Write the translator and justify both implications for every input. |

## Dependencies and stopping boundary

A map in one direction need not have an inverse. Recovering a particular solution may require more than preserving the decision bit.

## Selection procedure

**Worked example** · A system tests whether a list contains a zero. A client wants to know whether a list contains seven.

Subtract seven from every integer. A seven becomes zero and no other integer does. This direction lets the client reuse the zero test.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Diagram of two problems | Follow the instance forward and the useful algorithm back. |

## Failure signs

The team has a fast A solver and a map from A to B and promises a fast B solver.

## Cross-references

- [Mathematical Function, Variable, Equation, Identity, Solution, Root, Derivative, Iteration, and Convergence](mathematical-relation-solving.md)
- [Necessary and sufficient conditions](necessary-sufficient-condition.md)
- [Similarity, Difference, Analogy, Equivalence, and Match](similarity-difference-analogy-equivalence-match.md)
- [Decision algorithms and polynomial verification](decision-verifier.md)

## Sources and provenance

- [Cornell, polynomial reductions](https://www.cs.cornell.edu/courses/cs4820/2013sp/Handouts/reductions.pdf) · www.cs.cornell.edu
- [Stanford, mapping reductions](https://web.stanford.edu/class/archive/cs/cs103/cs103.1134/lectures/22/Slides22.pdf) · web.stanford.edu

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
