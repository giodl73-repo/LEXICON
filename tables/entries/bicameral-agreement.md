# Bicameral agreement and resolving differences

Status: candidate anchor entry

## Orientation

Separate votes can approve different versions of a bill carrying the same number. Under an identical-text procedure, a later exchange or a jointly prepared text can reconcile the two decisions. Preparation and approval are separate steps.

**Have two chambers approved the same wording of a measure?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `chamber-passage` | Which body took the recorded vote? | decision by one chamber |
| `interchamber-difference` | Which clauses still differ? | live disagreement between approved texts |
| `reconciliation-proposal` | Has a compromise been circulated? | proposed common wording |
| `concurrence-record` | Which version did the later vote accept? | acceptance of the other body's text |
| `common-text` | Can both votes be linked to one final text? | identical wording approved by both bodies |

## Root factorization

```text
bicameral-agreement
  := decision by one chamber
   x live disagreement between approved texts
   x proposed common wording
   x acceptance of the other body's text
   x identical wording approved by both bodies
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Compromise and concurrence | attempts to resolve a disagreement | Compare the version attached to each chamber's vote with the compromise print. |

## Dependencies and stopping boundary

Institutional comparison explains why the chambers play different roles. This entry follows their agreement on words. Later certification and commencement require other evidence.

## Selection procedure

**Worked example** · Two houses approve a transport bill. One includes an island route in a schedule and the other omits it.

Compare the schedules before reporting agreement, even when the main clauses match.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Legislative history | Track the document identifier as well as the voting body. |

## Failure signs

Both vote dates appear next to the bill number but neither vote names a print.

## Cross-references

- [Institutional comparison and functional equivalence](institutional-comparison.md)
- [Documentary version and revision lineage](document-revision-lineage.md)
- [Law, Legal Rule, Precedent, Judgment, Remedy, and Enforcement](law-legal-rule-precedent-judgment-remedy-enforcement.md)
- [Legislative amendments and the text as agreed](legislative-amendment.md)

## Sources and provenance

- [Consideration of amendments - UK Parliament](https://www.parliament.uk/about/how/laws/passage-bill/lords/lrds-consideration-of-amendments/) · www.parliament.uk
- [Keeping score: Parliamentary ping-pong in numbers](https://lordslibrary.parliament.uk/keeping-score-parliamentary-ping-pong-in-numbers/) · lordslibrary.parliament.uk
- [Legislative process, resolving differences between the chambers](https://www.wyden.senate.gov/imo/media/doc/legprocessflowchart.pdf#page=8) · www.wyden.senate.gov

The example is synthetic. The choice of distinctions and their application are editorial.
