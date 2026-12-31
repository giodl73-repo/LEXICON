# Position uncertainty and mapped displacement

Status: candidate anchor entry

## Orientation

An apparent displacement can include source error, registration error and deliberate separation of symbols. The features, dates and uncertainty statements must be comparable before a map difference supports a claim about movement.

**Does a shifted map symbol show movement on the ground?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `position-reference` | Which point on the object was located? | defined feature location |
| `position-source` | How was the location obtained? | survey or compilation method |
| `symbol-offset` | Was the symbol moved for legibility? | cartographic displacement |
| `location-error` | What discrepancy is documented at this feature? | distance to a reference position |
| `position-inference` | What motion remains plausible? | interpretation within the stated uncertainty |

## Root factorization

```text
map-position-uncertainty
  := defined feature location
   x survey or compilation method
   x cartographic displacement
   x distance to a reference position
   x interpretation within the stated uncertainty
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Location error and physical change | two coordinates differ | Compare the same reference point and identify the source of each coordinate. |

## Dependencies and stopping boundary

Uncertainty in interpolation concerns an estimated field. A symbol position may have been deliberately modified. An accuracy statement for a sample may leave this point open.

## Selection procedure

**Worked example** · Two editions place a tower 12 m apart. A note says one icon was moved away from a road label.

Recover the source coordinates before calling the tower a relocated structure.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Change map | Distinguish an offset on paper from a documented ground displacement. |

## Failure signs

An enlarged display makes an old location look more certain.

## Cross-references

- [Error, Bias, Accuracy, Trueness, Precision, Resolution, and Calibration](measurement-quality.md)
- [Spatial interpolation and station support](spatial-interpolation.md)
- [Cartographic scale and generalization](map-generalization.md)
- [Georeferencing and the choice of control points](map-georeferencing.md)

## Sources and provenance

- [Accuracy of US Topo maps, USGS](https://www.usgs.gov/faqs/how-accurate-are-us-topo-maps-and-why-dont-they-have-accuracy-statement?items_per_page=6&page=1&qt-news_science_products=4&tltagv_gid=466) · www.usgs.gov
- [Data quality, USGS](https://pubs.usgs.gov/tm/tm11b2/downloads/TM11-B2.pdf#page=13) · pubs.usgs.gov
- [Topographic standards and specifications, USGS](https://www.usgs.gov/ngp-standards-and-specifications/topographic-maps-standards-and-specifications) · www.usgs.gov

The example is synthetic. The choice of distinctions and their application are editorial.
