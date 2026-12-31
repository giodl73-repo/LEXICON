# Batch plotting DWG sheets in monochrome

In AutoCAD’s Publish workflow, prepare a named page setup in a separate drawing. Add the source DWG sheets to the batch, import that setup and assign it as a page setup override on compatible sheets. Publish to a test PDF without saving edits to the source drawings.

## A small proof first

For a color-dependent drawing set, choose the intended PDF device, page size, orientation and a monochrome plot style table such as `monochrome.ctb`. Enable plotting with plot styles. Check one sheet of each layout type for lineweights, borders and a known dimension before applying the setup across that group.

## One red object survives

True-color objects and embedded images can retain color even when indexed colors print black. Named plot styles use a different mode. Separate incompatible sheets and use the matching setup. If the override cannot produce the required result, preserve the originals and document which sheets need a separate output process.

## Change one thing

The test PDF is black throughout but a scale bar is too short. What should be checked next?

Look at the sheet size, plot scale and viewport ratio. A successful color override says nothing about whether the sheet was fitted to the wrong page.

## Follow the Tables

- [Monochrome batch plots and page setup overrides](../../../../tables/entries/batch-plot-override.md) · `sheet-override`
- [Monochrome batch plots and page setup overrides](../../../../tables/entries/batch-plot-override.md) · `plot-style-mode`
- [Viewport scale and plotted sheet scale](../../../../tables/entries/layout-viewport-scale.md) · `proof-dimension`
- [Can the black-only issue pass without saving model edits?](../../../../guides/atlas/prove-the-drawing-output.md#black-issue)

## Sources

- [Autodesk, create a drawing set for publishing](https://help.autodesk.com/cloudhelp/2026/ENU/DWGTrueView/files/GUID-954CC742-A6FC-42A4-8776-CD40B47AB220.htm)
- [Autodesk, importing page setups](https://help.autodesk.com/view/ACD/2027/ENU/?guid=GUID-AD77C304-90AC-43E2-8380-434FFEF7C4D7)
- [Autodesk, true color and monochrome output](https://help.autodesk.com/view/ACD/2022/ENU/?caas=caas%2Fsfdcarticles%2Fsfdcarticles%2FPlotting-True-Color-objects-in-monochrome.html)
- [Autodesk, scaling layout viewports](https://help.autodesk.com/view/ACD/2026/ENU/?guid=GUID-A576A246-5D21-45C8-8C12-F1FA2F9E373D)
