# PNG and camera RAW before compression

A PNG describes an image grid with defined samples such as grayscale values, RGB colors or palette indices and optional transparency. A typical camera raw file preserves measurements from the sensor along with data for interpreting them. On a common mosaic sensor each site measures light through one color filter. Developing the picture estimates the other channels and makes rendering choices.

## Follow one choice

Render a snow scene twice with different white balance settings. Save each rendering as a PNG. Both can preserve the supplied pixels exactly while showing the snow differently. They need not preserve the original filtered samples or the camera’s calibration data.

## Separate the axes

Compression concerns how the values are stored. The stage of the image pipeline determines which values exist to store. Even a high-bit-depth PNG produced without compression losses cannot by itself recover a highlight already clipped during rendering. Some raw formats also apply processing before storage.

## Change one thing

Can a program put sensor numbers in a grayscale PNG?

Yes, by a special convention. The recipient would still need the filter layout, scale and other interpretation data to use that grid as camera measurements.

## Follow the Tables

- [Photographic exposure and lost highlight detail](../../../../tables/entries/camera-exposure.md) · `capture-level`
- [Photographic exposure and lost highlight detail](../../../../tables/entries/camera-exposure.md) · `rendered-brightness`
- [Information, Data, Record, Schema, Signal, and Noise](../../../../tables/entries/information-data-signal-noise.md) · `schema`
- [Can the archive accept the bright arch on the capture test?](../../../../guides/atlas/test-image-tolerance.md#white-arch)

## Sources

- [W3C · PNG specification](https://www.w3.org/TR/png/)
- [Adobe · Digital raw capture](https://wwwimages.adobe.com/www.adobe.com/digitalimag/pdfs/understanding_digitalrawcapture.pdf)
- [Adobe Camera Raw · Tone and color](https://helpx.adobe.com/camera-raw/desktop/using/make-color-tonal-adjustments-camera.html)
