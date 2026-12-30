# Decision algorithms and polynomial verification

Status: candidate anchor entry

## Orientation

A decider answers yes or no from the instance alone. A verifier also receives a candidate witness. For NP, each yes instance has a polynomial-length witness that passes a polynomial-time check and no witness can pass for a no instance. A polynomial-time decider already serves as a verifier by ignoring its witness. The converse is the open P versus NP question.

**Does checking a submitted solution give me a fast way to find one?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `decision-input` | What information does the decider get? | instance without a proposed solution |
| `certificate-budget` | How long may a submitted witness be? | bound polynomial in input length |
| `verifier-completeness` | Can every genuine yes produce a passing witness? | existence of a certificate |
| `verifier-soundness` | Can a false instance ever pass? | exclusion of all false certificates |
| `verification-cost` | How does checking scale with the encoded input? | time bound for the checker |

## Root factorization

```text
decision-verifier
  := instance without a proposed solution
   x bound polynomial in input length
   x existence of a certificate
   x exclusion of all false certificates
   x time bound for the checker
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Finding and verifying | the same decision problem | Remove the proposed witness from the input and ask how the algorithm obtains its answer. |

## Dependencies and stopping boundary

A proof of a checker’s correctness leaves the cost of finding a witness open. A short certificate for yes need not supply one for no.

## Selection procedure

**Worked example** · A graph coloring contest gives each entrant a color list for every vertex.

Check that each color is permitted and that the ends of every edge differ. This verifies the submitted coloring. The checker still needs a list to run this way.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Complexity class definition | Trace which party supplies the missing information. |

## Failure signs

The estimate includes minutes to inspect a roster and omits days spent producing it.

## Cross-references

- [Validity, Soundness, Proof, Demonstration, and Refutation](validity-soundness-proof-demonstration-refutation.md)
- [Requirement, Specification, Verification, and Validation](requirement-specification-verification-validation.md)
- [Necessary and sufficient conditions](necessary-sufficient-condition.md)
- [Exactly one choice in a Boolean formula](exactly-one-constraint.md)

## Sources and provenance

- [Portland State, polynomial time and verification](https://web.cecs.pdx.edu/~maier/cs584/Lectures/lect09-11-ink.pdf) · web.cecs.pdx.edu
- [Illinois, verifiers and reductions](https://courses.grainger.illinois.edu/cs374al1/fa2026/lectures/NP-hardness-proofs.html) · courses.grainger.illinois.edu

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
