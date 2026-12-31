# Legislative amendments and the text as agreed

Status: candidate anchor entry

## Orientation

An amendment is an instruction to change a particular text. Its effect depends on the starting version, the disposition of that instruction and any later action replacing it. A proposal can acquire a number before it acquires effect.

**Which proposed changes became part of the working bill?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `amendment-target` | Which words are subject to the motion? | section and version to be changed |
| `amendment-operation` | How would the passage change? | insertion, deletion or substitution |
| `amendment-disposition` | Was the change adopted, withdrawn or left pending? | recorded action on the proposal |
| `amended-reading` | What language survives the recorded decisions? | text resulting from adopted changes |
| `subsequent-replacement` | Did another accepted change replace these words? | later action affecting the same passage |

## Root factorization

```text
legislative-amendment
  := section and version to be changed
   x insertion, deletion or substitution
   x recorded action on the proposal
   x text resulting from adopted changes
   x later action affecting the same passage
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Tabling and adoption | formal entries concerning an amendment | Find the vote or other disposition that actually authorized the edit under this procedure. |

## Dependencies and stopping boundary

Document lineage traces copies. A legislative amendment also needs a procedural disposition. Adoption in one body leaves later approval open.

## Selection procedure

**Worked example** · The journal accepts a motion replacing June with July and records a second proposal for September as withdrawn.

Enter July in the working text and retain September in the proposal history.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Amendment paper | Reconstruct the text in the order in which decisions took effect. |

## Failure signs

A published list of proposed amendments is printed as a consolidated bill.

## Cross-references

- [Documentary version and revision lineage](document-revision-lineage.md)
- [Quorum and voting thresholds](meeting-quorum.md)
- [Law, Legal Rule, Precedent, Judgment, Remedy, and Enforcement](law-legal-rule-precedent-judgment-remedy-enforcement.md)
- [Bicameral agreement and resolving differences](bicameral-agreement.md)

## Sources and provenance

- [Consideration of amendments - UK Parliament](https://www.parliament.uk/about/how/laws/passage-bill/lords/lrds-consideration-of-amendments/) · www.parliament.uk
- [Glossary of Senate Terms](https://www.rpc.senate.gov/glossary) · www.rpc.senate.gov
- [Legislative process, resolving differences between the chambers](https://www.wyden.senate.gov/imo/media/doc/legprocessflowchart.pdf#page=8) · www.wyden.senate.gov

The example is synthetic. The choice of distinctions and their application are editorial.
