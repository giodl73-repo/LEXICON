# Existential elimination and naming a witness

Status: candidate anchor entry

## Orientation

An existential claim supplies a qualifying object without identifying it. In a natural deduction proof, introduce a fresh temporary name in a subproof and assume that object qualifies. Derive a conclusion independent of the temporary name under the rule’s freshness conditions. Discharge the assumption. Naming a particular known person needs additional evidence.

**If somebody signed, may I conclude that Lin signed?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `witness-range` | Which domain supplies the unnamed object? | range of admissible witnesses |
| `temporary-parameter` | Is the proof name new to the relevant assumptions? | fresh local designation |
| `witness-premise` | What property may the local witness be assumed to have? | instantiated premise |
| `discharged-witness` | Does the conclusion stand without the local name? | scope of the subproof |
| `named-identification` | What independent evidence links the property to a named person? | identification beyond existence |

## Root factorization

```text
existential-elimination
  := range of admissible witnesses
   x fresh local designation
   x instantiated premise
   x scope of the subproof
   x identification beyond existence
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Temporary witness and identified person | something meets the description | Check whether the name brings in facts about a particular person or escapes into the final conclusion. |

## Dependencies and stopping boundary

Negating a universal can yield an existential. Proof rules govern how that existence claim can be used after its scope is clear.

## Selection procedure

**Worked example** · Someone on the committee signed. Every signatory on the committee received a receipt.

Call the signer w locally. Since w received a receipt, someone received one. That conclusion survives closing the subproof. A receipt for Lin needs a separate link.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Proof rule | Detect when an anonymous premise has silently acquired a known identity. |

## Failure signs

A proof assigns two independent existential statements the same name and merges their properties.

## Cross-references

- [Quantifier scope and negation](quantifier-scope.md)
- [Validity, Soundness, Proof, Demonstration, and Refutation](validity-soundness-proof-demonstration-refutation.md)
- [Identity, Namespace, Naming, Classification, and Versioning](identity-naming-classification-versioning.md)
- [Unique existence and different names](unique-existence.md)

## Sources and provenance

- [Open Logic, basic rules for first-order logic](https://forallx.openlogicproject.org/html/Ch36.html) · forallx.openlogicproject.org
- [Washington, methods of proof for quantifiers](https://staff.washington.edu/smcohen/120/Chapter12.pdf) · staff.washington.edu

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
