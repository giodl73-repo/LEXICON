# Illuminance at a surface

Status: candidate anchor entry

## Orientation

Illuminance describes luminous flux incident per unit area at a surface. One lux is one lumen per square meter. Distance, orientation, obstructions and the distribution of light can all affect what reaches a particular page. The total luminous output of a lamp answers a different question.

**Does a brighter lamp always mean more light at the page?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `incident-flux` | What light arrives at the patch? | incident luminous flux |
| `receiving-plane` | At what surface and orientation is it measured? | position and normal of the surface |
| `lux-reading` | What value is reported locally? | illuminance expressed in lux |
| `illuminance-pattern` | How does the value vary across the object? | distribution of local readings |
| `lamp-output` | What does the source rating describe? | total luminous flux from the source |

## Root factorization

```text
illuminance
  := incident luminous flux
   x position and normal of the surface
   x illuminance expressed in lux
   x distribution of local readings
   x total luminous flux from the source
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Lumens and lux | both are photometric measures | Locate the receiving surface and the area over which incident flux is distributed. |

## Dependencies and stopping boundary

Task illumination concerns the light available to someone doing something. A single local reading cannot describe the whole page or the perceived brightness of the paper.

## Selection procedure

**Worked example** · A lamp stays fixed while a book is tilted. A sensor on the page now receives less light.

The lamp's output can remain constant while the illuminance at the page changes.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Lamp specification | Identify which surface an illuminance reading actually represents. |

## Failure signs

A total in lumens is copied into a field for lux.

## Cross-references

- [Daylight distribution and visual comfort](architectural-daylighting.md)
- [Geometric Measure](geometric-measure.md)
- [Quantity Value, Numerical Value, Unit, Dimension, and Conversion](quantity-value-unit-conversion.md)
- [Luminous exposure over a display period](luminous-exposure.md)

## Sources and provenance

- [Light, ultraviolet and infrared, Canadian Conservation Institute](https://www.canada.ca/en/conservation-institute/services/agents-deterioration/light.html?wbdisable=true) · www.canada.ca
- [Lux, NIST](https://www.nist.gov/glossary-term/26871) · www.nist.gov
- [Lux, CIE International Lighting Vocabulary](https://cie.co.at/eilvterm/17-21-085) · cie.co.at
- [SI derived units with special names, NIST](https://www.nist.gov/system/files/documents/2017/03/29/si-base-units.pdf#page=1) · www.nist.gov

The example is synthetic. The choice of distinctions and their application are editorial.
