# Correlated color temperature and the color of a light source

Status: candidate anchor entry

## Orientation

For a source sufficiently close in chromaticity to the range of ideal thermal radiators, correlated color temperature describes a match to a point on that range. The value is in kelvin. Distinct spectral distributions can have the same rating, and the source need not be physically that hot.

**Do two lamps rated at the same kelvin value give the same spectrum?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `light-chromaticity` | Which color coordinates characterize the light? | chromaticity of the source |
| `planckian-reference` | What reference family is used? | locus of ideal thermal radiators |
| `color-temperature-rating` | What value describes the nearest reference? | correlated color temperature in kelvin |
| `chromaticity-offset` | How far does the source sit from the reference locus? | departure not specified by the rating alone |
| `spectral-comparison` | How is the light distributed across wavelengths? | spectral information beyond the rating |

## Root factorization

```text
correlated-color-temperature
  := chromaticity of the source
   x locus of ideal thermal radiators
   x correlated color temperature in kelvin
   x departure not specified by the rating alone
   x spectral information beyond the rating
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Color temperature and physical temperature | both can be expressed in kelvin | Identify whether the number comes from a color comparison or a thermal measurement. |

## Dependencies and stopping boundary

A correlated rating becomes inappropriate far from the reference locus. Even a close match in rating cannot establish the appearance of every colored surface.

## Selection procedure

**Worked example** · Two lamps carry a 3000 K rating. Their measured spectra have peaks in different regions.

The labels agree about one summary of chromaticity. A claim about the spectra needs the fuller measurements.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Lamp label | Separate a color descriptor from temperature and spectral identity. |

## Failure signs

A kelvin rating is treated as a thermometer reading for the housing.

## Cross-references

- [Periodic and Wave Quantity](periodic-wave-quantity.md)
- [Thermal Quantity](thermal-quantity.md)
- [Quantity Value, Numerical Value, Unit, Dimension, and Conversion](quantity-value-unit-conversion.md)
- [Illuminance at a surface](illuminance.md)

## Sources and provenance

- [LED Lighting in Museums and Art Galleries, Canadian Conservation Institute](https://www.canada.ca/en/conservation-institute/services/conservation-preservation-publications/technical-bulletins/led-lighting-museums.html) · www.canada.ca
- [Correlated colour temperature, CIE International Lighting Vocabulary](https://cie.co.at/eilvterm/17-23-068) · cie.co.at
- [LED Color Characteristics, US Department of Energy](https://www.energy.gov/sites/default/files/2016/08/f33/led-color-characteristics-factsheet.pdf#page=2) · www.energy.gov

The example is synthetic. The choice of distinctions and their application are editorial.
