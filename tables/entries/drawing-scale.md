# Scale bars and resized building drawings

Status: candidate anchor entry

## Orientation

A scale ratio relates distance on a drawing to distance on the building. Resizing changes the ratio. A graphic bar resizes with the image if the transformation is uniform. A check in one direction may miss stretching in the other.

**Can the original drawing scale still be used on a reduced copy?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `scale-statement` | Which ratio was printed originally? | declared drawing scale |
| `graphic-scale` | How long is the reference bar on this copy? | measured length of a labeled span |
| `copy-resize` | What changed in reproduction? | factor applied to the sheet |
| `scale-direction` | Which direction has a check length? | axis of the calibrated span |
| `scale-residual` | How closely does a known dimension reproduce? | difference after conversion |

## Root factorization

```text
drawing-scale
  := declared drawing scale
   x measured length of a labeled span
   x factor applied to the sheet
   x axis of the calibrated span
   x difference after conversion
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Scale ratio and graphic bar | both express represented distance | Measure the bar after resizing before using the printed ratio. |

## Dependencies and stopping boundary

Unit conversion changes labels for the same length. Resizing changes the relationship between lengths. A verified bar cannot correct arbitrary page distortion.

## Selection procedure

**Worked example** · On a half-size copy the bar for 5 m measures 25 mm. The original caption reads one to one hundred.

Use one to two hundred along the verified axis. Check the other direction independently.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Drawing caption | Test the actual copy against a labeled length. |

## Failure signs

A screenshot is measured using the original paper ratio.

## Cross-references

- [Drawing, model, and built realization](architectural-representation.md)
- [Quantity Value, Numerical Value, Unit, Dimension, and Conversion](quantity-value-unit-conversion.md)
- [Reproduction and facsimile](facsimile-reproduction.md)
- [Detail dimensions and the faces of a joint](detail-dimension.md)

## Sources and provenance

- [Historic American Buildings Survey (HABS) Drawing Guidelines](https://www.nps.gov/subjects/heritagedocumentation/upload/HABS-Guidelines-Measured-Drawings_508.pdf#page=3) · www.nps.gov
- [Drawing for Understanding, Historic England](https://historicengland.org.uk/images-books/publications/drawing-for-understanding/) · historicengland.org.uk

The example is synthetic. The choice of distinctions and their application are editorial.
