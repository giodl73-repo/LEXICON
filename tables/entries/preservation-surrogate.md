# Access copy and preservation surrogate

Status: candidate anchor entry

## Orientation

A preservation master retains properties selected for future use. A derivative may trade detail for ease of delivery. Whether a substitute works depends on which question a user needs it to answer.

**Which properties must a substitute retain?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `preservation-master` | Which file anchors later derivatives? | retained source representation |
| `access-derivative` | What did the access process change? | delivery purpose and transformation |
| `significant-property` | Which detail must remain observable? | feature needed for a use |
| `surrogate-fidelity` | How closely does the copy retain that feature? | comparison procedure and tolerance |
| `bit-preservation` | Can the stored file itself be recovered intact? | stored bytes and integrity evidence |

## Root factorization

```text
preservation-surrogate
  := retained source representation
   x delivery purpose and transformation
   x feature needed for a use
   x comparison procedure and tolerance
   x stored bytes and integrity evidence
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Bit integrity and functional fidelity | preservation success | An intact image can be too coarse for the required inspection. |

## Dependencies and stopping boundary

Type and token cover instantiation. This entry selects a surrogate for an explicit preservation or access use and describes the information lost in making it.

## Selection procedure

**Worked example** · A monochrome scan preserves the wording of a register but merges corrections made in red with the original ink.

Ask a reader to distinguish the corrections in both images and record the result separately from the file integrity check.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Format inventory | Test a property needed for the proposed use of a surrogate. |

## Failure signs

A checksum alone serves as evidence of visual fidelity.

## Cross-references

- [Collection Identity, Membership, Arrangement, and Completeness](collection-identity-membership-arrangement-completeness.md)
- [Type, Token, Instantiation, Realization, and Embodiment](type-token-instantiation-realization-embodiment.md)

## Sources and provenance

- [Library of Congress, bit preservation and long-term usability](https://www.loc.gov/programs/digital-collections-management/digital-formats/bit-level-preservation-and-long-term-usability/) · loc.gov
- [Library of Congress, guidelines for preservation digitization](https://www.loc.gov/preservation/resources/rt/guide/guid_dig.html) · loc.gov

The example is synthetic. The comparison is an editorial application of the cited material.
