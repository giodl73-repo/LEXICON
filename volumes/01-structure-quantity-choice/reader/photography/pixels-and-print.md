# Megapixels, PPI, DPI and print size

Pixel dimensions tell you how many samples the image contains. Pixels per inch, or PPI, tells you how densely those samples are placed at a chosen print size. Printer dots per inch, or DPI, describes output marks. A printer may use several dots to render one image pixel.

## Size a file

A 6,000 by 4,000 pixel image contains 24 million pixels, or 24 megapixels. At 300 PPI it prints 20 by about 13.3 inches. At 200 PPI it prints 30 by 20 inches. With resampling turned off the stored pixel count is the same.

## Crop or resample?

Cropping away half the width with height unchanged leaves 12 megapixels. Resampling back to the original dimensions creates more samples. It cannot guarantee recovery of detail the camera never resolved. Motion, optics and focus can all limit the detail before printing.

## Change one thing

Changing only the resolution tag from 72 to 300 PPI makes the reported print smaller. Did the file lose image samples?

Check the dimensions in pixels. If those stay fixed, only the placement of the samples on paper has changed.

## Follow the Tables

- [Photographic cropping and the source frame](../../../../tables/entries/photographic-crop.md) · `crop-window`
- [Quantity Value, Numerical Value, Unit, Dimension, and Conversion](../../../../tables/entries/quantity-value-unit-conversion.md) · `unit-conversion`
- [Error, Bias, Accuracy, Trueness, Precision, Resolution, and Calibration](../../../../tables/entries/measurement-quality.md) · `instrument-resolution`

## Sources

- [Adobe · Pixel dimensions and resampling](https://helpx.adobe.com/photoshop/desktop/crop-resize-transform/resize-adjust-resolution/image-size-resolution-and-resampling.html)
- [Adobe · Printer resolution](https://helpx.adobe.com/photoshop/desktop/crop-resize-transform/resize-adjust-resolution/printer-resolution.html)
