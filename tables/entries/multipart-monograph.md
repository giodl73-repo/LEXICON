# Multipart monographs and the planned end

Status: candidate anchor entry

## Orientation

A multipart monograph is a work planned for completion in more than one part. A serial is issued in successive parts with no predetermined conclusion under common cataloging conventions. A finite work can appear inside a continuing series.

**Is the next volume part of a finite work or an ongoing series?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `multipart-level` | Which publication layer is being described? | finite work or containing series |
| `completion-plan` | What indicates the project will end? | declared endpoint of publication |
| `part-designation` | How is each part identified? | number or name within the work |
| `planned-extent` | Which parts should complete the project? | anticipated scope under the plan |
| `issued-extent` | What parts have appeared? | published units to date |

## Root factorization

```text
multipart-monograph
  := finite work or containing series
   x declared endpoint of publication
   x number or name within the work
   x anticipated scope under the plan
   x published units to date
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Finite work and continuing series | volumes arrive over time | Look for an intended conclusion at the level of the work under review. |

## Dependencies and stopping boundary

A collection can stop growing by accident. A publication ending early does not establish an original plan for completion.

## Selection procedure

**Worked example** · An annual research series publishes a two-volume gazetteer. The publisher announces both parts in advance.

Describe the gazetteer as finite within the continuing parent series.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Volume count | Test the intended endpoint separately for the work and its container. |

## Failure signs

Publication stops after three parts and a finite plan is inferred retroactively.

## Cross-references

- [Collection Identity, Membership, Arrangement, and Completeness](collection-identity-membership-arrangement-completeness.md)
- [Serialization and installment](serialization.md)
- [Metadata assertion and description granularity](metadata-scope.md)
- [Serial title changes and continuity of a run](serial-title-change.md)

## Sources and provenance

- [CONSER, What is a serial?](https://www.loc.gov/aba/pcc/conser/CCM/Module2.pdf#page=6) · www.loc.gov
- [CONSER, serial works and finite publications](https://www.loc.gov/aba/pcc/conser/CCM/Module1.pdf#page=8) · www.loc.gov
- [CONSER, core elements](https://www.loc.gov/aba/pcc/conser/documents/CONSER-MARC-to-RDA.pdf#page=13) · www.loc.gov

The example is synthetic. The choice of distinctions and their application are editorial.
