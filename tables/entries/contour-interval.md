# Contour intervals and elevation change

Status: candidate anchor entry

## Orientation

A contour joins mapped points assigned the same elevation. The interval gives the vertical change between successive ordinary levels. A labeled index contour may be separated from the next index by several ordinary intervals. Supplementary lines can use a different step.

**How much height separates two contour lines?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `contour-level` | What height does this line represent? | elevation relative to the map datum |
| `vertical-step` | How much separates ordinary levels? | interval stated in the legend |
| `index-contour` | How often is a line emphasized? | sequence of indexed levels |
| `contour-count` | How many changes lie between endpoints? | number of vertical intervals traversed |
| `supplementary-contour` | Which lines use a different step? | special convention for additional relief |

## Root factorization

```text
contour-interval
  := elevation relative to the map datum
   x interval stated in the legend
   x sequence of indexed levels
   x number of vertical intervals traversed
   x special convention for additional relief
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Interval and spacing | both separate contours | Read height change from the legend and plan distance from the map scale. |

## Dependencies and stopping boundary

A vertical datum fixes the origin. The interval describes differences. A route that descends and climbs needs its changes treated in order.

## Selection procedure

**Worked example** · A slope rises monotonically from a line marked 100 to the fourth ordinary line above it. The interval is 5 m.

Count four intervals, giving a rise of 20 m and a final level of 120 m.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Map legend | Count spaces between levels and check for auxiliary lines. |

## Failure signs

Five contours including both endpoints are treated as five changes.

## Cross-references

- [Vertical datums and height reference surfaces](vertical-datum.md)
- [Cartographic scale and generalization](map-generalization.md)
- [Historical map and cartographic source](historical-map.md)
- [Terrain gradient and horizontal run](terrain-gradient.md)

## Sources and provenance

- [What is a topographic map?, U.S. Geological Survey](https://www.usgs.gov/faqs/what-a-topographic-map?items_per_page=6&page=1) · www.usgs.gov
- [Topographic map symbols, USGS](https://pubs.usgs.gov/gip/TopographicMapSymbols/topomapsymbols.pdf#page=1) · pubs.usgs.gov
- [Elevation, National Geographic](https://education.nationalgeographic.org/resource/elevation/) · education.nationalgeographic.org

The example is synthetic. The choice of distinctions and their application are editorial.
