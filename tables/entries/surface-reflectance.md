# Surface reflectance and atmospheric correction

Status: candidate anchor entry

## Orientation

An optical sensor records radiation reaching it. Top-of-atmosphere reflectance and estimates of surface reflectance represent different stages of processing. Atmospheric correction models the contribution of the path between the ground and the sensor.

**What part of a satellite band value is attributed to the surface?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `sensor-radiance` | Which band and sensor supplied the signal? | radiation observed in a spectral band |
| `top-of-atmosphere-reflectance` | Which illumination correction has already been applied? | normalized signal at the sensor |
| `atmospheric-correction` | How was the intervening atmosphere accounted for? | assumptions about absorption and scattering |
| `surface-reflectance-estimate` | Which product represents the ground-level estimate? | inferred reflected fraction at the surface |
| `quality-mask` | Which pixels are suitable for this comparison? | cloud, shadow and other validity flags |

## Root factorization

```text
surface-reflectance
  := radiation observed in a spectral band
   x normalized signal at the sensor
   x assumptions about absorption and scattering
   x inferred reflected fraction at the surface
   x cloud, shadow and other validity flags
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| A clear-looking image and an atmospherically corrected product | a visible ground feature | Read the processing level and flags. Visibility of a field on screen cannot identify the radiometric product. |

## Dependencies and stopping boundary

The signal entry separates measured data from noise. This analysis identifies the physical quantity assigned to each processing stage. Inferring a crop condition from reflectance requires a separate model.

## Selection procedure

**Worked example** · Two band arrays use the same integer range. One stores scaled surface reflectance and the other scaled top-of-atmosphere values.

Apply each product's documented scale and offset, then obtain comparable processing levels before differencing.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Band value | Compare the same spectral quantity after recovering scale factors and masks. |

## Failure signs

Equal digital numbers from different processing levels are called equal surface conditions.

## Cross-references

- [Information, Data, Record, Schema, Signal, and Noise](information-data-signal-noise.md)
- [Measurement proxy and construct validity](proxy-construct-validity.md)
- [False-color composite and channel assignment](false-color-composite.md)

## Sources and provenance

- [Landsat Collection 2 Surface Reflectance — U.S. Geological Survey](https://www.usgs.gov/landsat-missions/landsat-collection-2-surface-reflectance) · www.usgs.gov
- [Landsat Collection 2 Level-1 Data — U.S. Geological Survey](https://www.usgs.gov/landsat-missions/landsat-collection-2-level-1-data) · www.usgs.gov

The example is synthetic. The choice of distinctions and their application are editorial.
