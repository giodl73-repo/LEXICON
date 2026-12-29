# Detail dimensions and the faces of a joint

Status: candidate anchor entry

## Orientation

A detail can show a joint at a much larger scale than its parent drawing. Projecting the dimension lines back to the relevant faces identifies the opening, cover or overlap being measured. Several spans may share one nominal label.

**Which surfaces does the dimension on the enlarged detail connect?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `detail-callout` | Where does this fragment belong? | reference to the parent view |
| `dimension-endpoints` | Which faces do the extension lines locate? | start and end surfaces |
| `finish-build-up` | Which layers enter the dimension? | linings and surface thicknesses |
| `clear-opening` | How much space remains between finishes? | free span after allowances |
| `joint-difference` | How far apart are two readings of the same span? | residual after matching the faces |

## Root factorization

```text
detail-dimension
  := reference to the parent view
   x start and end surfaces
   x linings and surface thicknesses
   x free span after allowances
   x residual after matching the faces
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Rough opening and clear opening | the same doorway | Identify layers between the structural edge and the finished face. |

## Dependencies and stopping boundary

A construction detail locates a junction. This check concerns the dimension witness lines alone. A nominal width does not establish an installed clearance.

## Selection procedure

**Worked example** · A frame has a 900 mm opening before two 15 mm liners are fitted.

For this simplified section the free span is 870 mm. Keep the 900 mm structural dimension alongside it.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Enlarged detail | Resolve apparent disagreement by identifying the measured faces. |

## Failure signs

The outer frame width is copied into the clear-opening schedule.

## Cross-references

- [Drawing, model, and built realization](architectural-representation.md)
- [Requirement, Specification, Verification, and Validation](requirement-specification-verification-validation.md)
- [Documentary version and revision lineage](document-revision-lineage.md)
- [Measured building surveys and closure checks](survey-closure.md)

## Sources and provenance

- [Understanding Historic Buildings, Historic England](https://historicengland.org.uk/images-books/publications/understanding-historic-buildings/heag099-understanding-historic-buildings/#page=19) · historicengland.org.uk
- [Historic American Buildings Survey (HABS) Drawing Guidelines](https://www.nps.gov/subjects/heritagedocumentation/upload/HABS-Guidelines-Measured-Drawings_508.pdf#page=6) · www.nps.gov
- [Drawing for Understanding, Historic England](https://historicengland.org.uk/images-books/publications/drawing-for-understanding/) · historicengland.org.uk

The example is synthetic. The choice of distinctions and their application are editorial.
