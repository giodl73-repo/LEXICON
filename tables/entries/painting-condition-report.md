# Painting condition reports and observed change

Status: candidate anchor entry

## Orientation

A condition report records an object, date, examination scope and observed features. A later report can identify change only where the earlier documentation supports comparison. A newly recorded mark may have existed before the second examination.

**What changed between two examinations of the painting?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `condition-baseline` | What was documented before the move? | earlier report with location and date |
| `examination-scope` | Which parts could each observer see? | parts viewed and conditions of inspection |
| `condition-notation` | Where exactly is the recorded feature? | feature description and location on the object |
| `observed-condition-change` | Which feature changed between the reports? | difference supported by comparable observations |
| `cause-attribution` | What supports an account of how the change occurred? | additional evidence about the time and mechanism of change |

## Root factorization

```text
painting-condition-report
  := earlier report with location and date
   x parts viewed and conditions of inspection
   x feature description and location on the object
   x difference supported by comparable observations
   x additional evidence about the time and mechanism of change
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| A newly noticed mark and newly incurred damage | a feature appearing in a later report | Review comparable views of the same surface and distinguish absence of notation from evidence of absence. |

## Dependencies and stopping boundary

Conservation records describe care or intervention. Condition reporting establishes what could be observed at a given time. A change between reports need not identify the event responsible.

## Selection procedure

**Worked example** · A return photograph shows a line beside the lower frame. The outgoing photograph stops above that area.

Record the line as observed on return. The earlier image cannot establish whether the feature appeared during the loan.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Loan condition form | Match marked locations and date the supporting views at both examinations. |

## Failure signs

Every extra line on the return report is charged to the last borrower.

## Cross-references

- [Restoration and conservation](conservation-restoration.md)
- [Provenance and historical custody](object-provenance.md)
- [General section loss and localized corrosion](corrosion-distribution.md)

## Sources and provenance

- [Canadian Conservation Institute, condition reporting for paintings](https://www.canada.ca/en/conservation-institute/services/conservation-preservation-publications/canadian-conservation-institute-notes/condition-reporting-paintings-introduction.html) · www.canada.ca
- [Canadian Conservation Institute, examination and condition checklists](https://www.canada.ca/en/conservation-institute/services/conservation-preservation-publications/canadian-conservation-institute-notes/condition-reporting-paintings-examination-techniques.html) · www.canada.ca
- [Paintings: Considerations Prior to Travel – CCI Notes 10/15 - Canada.ca](https://www.canada.ca/en/conservation-institute/services/conservation-preservation-publications/canadian-conservation-institute-notes/paintings-considerations-travel.html) · www.canada.ca

The example is synthetic. The choice of distinctions and their application are editorial.
