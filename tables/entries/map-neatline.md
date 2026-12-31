# Map neatlines and the extent of a sheet

Status: candidate anchor entry

## Orientation

A neatline frames the map body. The surrounding margin can carry grid labels, publication details and other information. A digital crop may remove that margin or cut into the map. Insets can have their own frames.

**Does the scanned edge mark the limit of the mapped territory?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `map-body` | What area contains the mapped features? | main field of representation |
| `neatline-edge` | Which line marks its limit? | frame of the map proper |
| `map-collar` | What lies outside the frame? | marginal information and labels |
| `sheet-crop` | Where does the scan end? | physical or digital clipping boundary |
| `sheet-join` | How closely do neighboring frames align? | separation at a common edge |

## Root factorization

```text
map-neatline
  := main field of representation
   x frame of the map proper
   x marginal information and labels
   x physical or digital clipping boundary
   x separation at a common edge
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Frame and paper edge | a line bounds the image | Locate the mapped field before reading the limits of a scan. |

## Dependencies and stopping boundary

A preservation copy may deliberately include the complete sheet. The outer pixels alone cannot define geographic extent. A decorative border can require interpretation.

## Selection procedure

**Worked example** · Two scans overlap by a strip of white margin. Their labeled neatlines meet at a common grid mark.

Use the shared grid mark to join the mapped fields and preserve the margins separately.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Scanned sheet | Choose a geographic join independently of paper size. |

## Failure signs

A cropped border is read as the end of a road.

## Cross-references

- [Historical map and cartographic source](historical-map.md)
- [Cartographic scale and generalization](map-generalization.md)
- [Access copy and preservation surrogate](preservation-surrogate.md)
- [Georeferencing and the choice of control points](map-georeferencing.md)

## Sources and provenance

- [Beyond the neat line, Library of Congress](https://blogs.loc.gov/maps/2019/08/beyond-the-neat-line-cartographys-hidden-dimension/) · blogs.loc.gov
- [Map margin, USGS](https://www.usgs.gov/media/files/map-margin) · www.usgs.gov
- [Topographic standards and specifications, USGS](https://www.usgs.gov/ngp-standards-and-specifications/topographic-maps-standards-and-specifications) · www.usgs.gov

The example is synthetic. The choice of distinctions and their application are editorial.
