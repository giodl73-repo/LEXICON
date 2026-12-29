# Image histograms, clipping and RAW versus JPEG

A histogram counts pixels at each tonal level. Read from dark at the left to bright at the right, with higher bars for more pixels. A buildup at an edge can warn of clipping. Check individual color channels and locate the affected pixels before deciding to change exposure.

## The graph cannot identify the subject

A white background can legitimately fill the bright end. A small clipped highlight in a face can matter more than thousands of background pixels. Inspect the relevant area and a highlight warning. Many cameras graph a rendered preview, which can differ from the underlying raw capture.

## What RAW can rescue

Under a warm indoor lamp, a RAW file usually lets the editor revise white balance from higher precision sensor data before final tone and color processing. An in-camera JPEG already has much of that processing applied. Strong corrections can expose rounding or compression artifacts. A RAW converter may recover highlight detail absent from a rendered preview if the original channel retained information.

Values saturated in the underlying capture cannot be reconstructed from brightness adjustments alone. JPEG may still suit immediate delivery when the existing rendering works.

## Change one thing

A bright wall and a white dress have the same histogram. Can the graph alone show which image has lost important detail?

No. A histogram omits spatial arrangement and the photographer’s priorities. Inspect texture in the dress and check whether the original data retain usable variation.

## Follow the Tables

- [Photographic exposure and lost highlight detail](../../../../tables/entries/camera-exposure.md) · `highlight-clipping`
- [Distribution, Shape, Skewness, Tail, Outlier, and Extreme Value](../../../../tables/entries/distribution-shape-skewness-tail-outlier-extreme-value.md) · `distribution`
- [Can the archive accept the bright arch on the capture test?](../../../../guides/atlas/test-image-tolerance.md#white-arch)

## Sources

- [Adobe · Reading the histogram](https://helpx.adobe.com/photoshop/desktop/adjust-color/color-corrections/use-the-histogram-panel.html)
- [Adobe Camera Raw · Tone and color adjustments](https://helpx.adobe.com/camera-raw/desktop/using/make-color-tonal-adjustments-camera.html)
- [Adobe · RAW and JPEG capture](https://www.adobe.com/creativecloud/photography/discover/raw-vs-jpeg.html)
