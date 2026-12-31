# Monochrome batch plots and page setup overrides

Status: candidate anchor entry

## Orientation

Prepare a named page setup for the intended device, sheet size and plot style. In a compatible publish workflow add the sheets, import the setup from a reference drawing and assign it as an override to the matching sheets. Publish a separate test PDF without saving edits to the source drawings. Verify colors, lineweights and page bounds before running the batch.

**Can I publish many DWG sheets in black without recoloring the drawings?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `source-drawing-state` | Which drawings must remain unchanged? | preserved design files |
| `page-setup-definition` | What output settings travel together? | named plot configuration |
| `sheet-override` | Which selected layouts receive the imported setup? | publish-time assignment |
| `plot-style-mode` | Does the drawing use color-dependent or named styles? | CTB or STB compatibility |
| `monochrome-proof` | Which objects still print in color or lose line detail? | output inspection |

## Root factorization

```text
batch-plot-override
  := preserved design files
   x named plot configuration
   x publish-time assignment
   x CTB or STB compatibility
   x output inspection
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Plot style and object color | both affect printed appearance | Check whether the setup controls rendering or the operator has edited the model’s assigned colors. |

## Dependencies and stopping boundary

A monochrome color-dependent table can leave true-color objects or imagery unaffected. Named styles require a compatible configuration. Product and version support for overrides varies.

## Selection procedure

**Worked example** · A set has A3 drawings and larger plans. A test using monochrome.ctb makes indexed colors black but leaves one logo colored.

Group sheets by compatible page settings. Inspect the logo’s color mode and any embedded image. If the entire delivery must be black, use an appropriate separate output conversion and recheck the result.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Plot command reference | Locate the temporary override and the classes of object that can escape it. |

## Failure signs

An operator overwrites source layer colors to meet a one-time printing request.

## Cross-references

- [Scale bars and resized building drawings](drawing-scale.md)
- [Documentary version and revision lineage](document-revision-lineage.md)
- [Requirement, Specification, Verification, and Validation](requirement-specification-verification-validation.md)
- [Viewport scale and plotted sheet scale](layout-viewport-scale.md)

## Sources and provenance

- [Autodesk, create a drawing set for publishing](https://help.autodesk.com/cloudhelp/2026/ENU/DWGTrueView/files/GUID-954CC742-A6FC-42A4-8776-CD40B47AB220.htm) · help.autodesk.com
- [Autodesk, importing page setups](https://help.autodesk.com/view/ACD/2027/ENU/?guid=GUID-AD77C304-90AC-43E2-8380-434FFEF7C4D7) · help.autodesk.com
- [Autodesk, true color and monochrome output](https://help.autodesk.com/view/ACD/2022/ENU/?caas=caas%2Fsfdcarticles%2Fsfdcarticles%2FPlotting-True-Color-objects-in-monochrome.html) · help.autodesk.com

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
