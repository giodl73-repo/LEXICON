# Vertical datums and height reference surfaces

Status: candidate anchor entry

## Orientation

A vertical datum supplies a reference for heights or depths. A height above a mathematical ellipsoid, an elevation tied to a gravity-based datum and a charted depth below a tidal datum can describe the same location with different numbers.

**From which surface is this elevation measured?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `height-reference-surface` | What defines zero for the measurement? | datum definition and realization |
| `ellipsoidal-height` | Which ellipsoid underlies this geometric height? | distance relative to the reference ellipsoid |
| `orthometric-height` | Which height system follows the gravity field? | height relative to a gravity-based surface |
| `tidal-reference-plane` | Which tidal convention supplies the reference? | local water-level statistic and epoch |
| `vertical-transformation` | What conversion applies at this site? | source datum, target datum and location |

## Root factorization

```text
vertical-datum
  := datum definition and realization
   x distance relative to the reference ellipsoid
   x height relative to a gravity-based surface
   x local water-level statistic and epoch
   x source datum, target datum and location
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Matching units and matching datums | values expressed in meters | Find the zero surface, sign convention and location before differencing values. |

## Dependencies and stopping boundary

Coordinate geometry describes the axes. The vertical datum identifies their physical or conventional zero. High-accuracy transformations require the relevant survey model and epoch.

## Selection procedure

**Worked example** · An old pier plan gives a deck height above local chart datum. A newer survey gives elevation above a national vertical datum.

Find a surveyed relation between the datums at the pier before attributing the difference to settlement.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Survey spot height | Name the reference surface before treating height differences as terrain change. |

## Failure signs

A chart depth is subtracted directly from a land elevation simply because both are in meters.

## Cross-references

- [Geometric Object, Point, Curve, Path, Length, Shape, Angle, Coordinate System, Reference Frame, and Unit Circle](geometric-reference-structure.md)
- [Historical map and cartographic source](historical-map.md)
- [Relative sea level and vertical land motion](relative-sea-level.md)

## Sources and provenance

- [National Geodetic Survey - Vertical Datums](https://www.ngs.noaa.gov/datums/vertical/) · www.ngs.noaa.gov
- [What is a datum? — NGS Facts — NGS INFO - About Us — National Geodetic Survey](https://nweb.ngs.noaa.gov/INFO/facts/datum.shtml) · nweb.ngs.noaa.gov
- [What is a datum?](https://oceanservice.noaa.gov/facts/datum.html) · oceanservice.noaa.gov

The example is synthetic. The choice of distinctions and their application are editorial.
