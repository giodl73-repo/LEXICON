# Viewport scale and plotted sheet scale

Status: candidate anchor entry

## Orientation

A layout viewport displays model geometry at a chosen relationship to paper units. Plotting or printing the layout can apply another scaling step. Keep the model at its design size, set and lock the viewport and check the sheet at its specified paper size. A later fit-to-page option can undo the intended ratio.

**Why can a correct model give a print at the wrong scale?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `model-unit` | What physical length does one drawing unit represent? | model convention |
| `viewport-ratio` | How many paper units represent the model length? | view transformation |
| `view-lock` | Can a zoom change the stored ratio? | viewport protection |
| `sheet-factor` | Does publication or printing rescale the layout? | paper output multiplier |
| `proof-dimension` | What length appears on the final sheet? | measured scale test |

## Root factorization

```text
layout-viewport-scale
  := model convention
   x view transformation
   x viewport protection
   x paper output multiplier
   x measured scale test
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Model scaling and viewport scaling | the object appears larger or smaller | Inspect the model coordinates and the view ratio separately. Changing a view does not have to resize the part. |

## Dependencies and stopping boundary

A drawing’s scale statement gives the intended ratio. The viewport and output chain determine where an unintended rescaling occurred.

## Selection procedure

**Worked example** · A four-meter wall should print as 40 millimeters at one to one hundred. The layout is correct but the printer applies a 95 percent fit.

Measure 38 millimeters on the print. Restore actual-size printing for that sheet and check the 40-millimeter span again.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Drawing scale note | Trace an error to the model, viewport or final paper transformation. |

## Failure signs

A drafter changes the wall length to compensate for a printer margin.

## Cross-references

- [Scale bars and resized building drawings](drawing-scale.md)
- [Detail dimensions and the faces of a joint](detail-dimension.md)
- [Geometric Object, Point, Curve, Path, Length, Shape, Angle, Coordinate System, Reference Frame, and Unit Circle](geometric-reference-structure.md)
- [Monochrome batch plots and page setup overrides](batch-plot-override.md)

## Sources and provenance

- [Autodesk, scaling layout viewports](https://help.autodesk.com/view/ACD/2026/ENU/?guid=GUID-A576A246-5D21-45C8-8C12-F1FA2F9E373D) · help.autodesk.com
- [Autodesk, model and layout space](https://help.autodesk.com/cloudhelp/2025/ENU/AutoCAD-MAC-GettingStarted/files/GUID-775647A9-6289-47B2-84A1-3DD463696FD7.htm) · help.autodesk.com

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
