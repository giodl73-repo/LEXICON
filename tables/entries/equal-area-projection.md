# Equal-area maps and relative size

Status: candidate anchor entry

## Orientation

An equal-area projection represents equal ground areas by equal map areas at a common scale. Shapes may change along the way. Independently resized inset maps can undo a direct visual comparison even when both projections preserve area.

**Can the printed areas of two regions be compared directly?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `area-invariant` | Which relationship survives projection? | ratio of ground areas |
| `projection-model` | Which surface supplies the reference? | sphere or ellipsoid used |
| `map-scale-match` | Have the panels been resized together? | common reproduction scale |
| `region-outline` | Which boundary defines each region? | extent included in the comparison |
| `area-exception` | What disrupts the visible ratio? | inset or transformation applied separately |

## Root factorization

```text
equal-area-projection
  := ratio of ground areas
   x sphere or ellipsoid used
   x common reproduction scale
   x extent included in the comparison
   x inset or transformation applied separately
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Area preservation and shape preservation | both constrain distortion | Use equal-area reference patches at several latitudes to test a size comparison. |

## Dependencies and stopping boundary

Geometric area measures a region on a specified surface. A drawn polygon has a second scale history. Reprojection cannot repair an altered outline.

## Selection procedure

**Worked example** · A map gives two islands equal areas. A layout doubles the width and height of one inset.

Its printed area becomes four times as large. Restore the common scale before comparing the islands.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| World map legend | Trace the area ratio through projection and layout. |

## Failure signs

Equal-area labels are treated as permission to compare unrelated inset sizes.

## Cross-references

- [Geometric Measure](geometric-measure.md)
- [Cartographic scale and generalization](map-generalization.md)
- [Comparative Quantity](comparative-quantity.md)
- [Conformal maps and local angles](conformal-projection.md)

## Sources and provenance

- [Guide to selecting map projections, USGS](https://pubs.usgs.gov/pp/1453/report.pdf#page=15) · pubs.usgs.gov
- [Uses of map projections, USGS](https://www.usgs.gov/faqs/how-are-different-map-projections-used?qt-news_science_products=0) · www.usgs.gov
- [Map projections, Cal Poly Humboldt](https://gsp.humboldt.edu/olm/Activities/GSP_270/Lab_FunWithProjections/USGS%20Map%20Projections.pdf#page=2) · gsp.humboldt.edu

The example is synthetic. The choice of distinctions and their application are editorial.
