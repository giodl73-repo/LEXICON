# Landscape change and historical land use

Status: candidate anchor entry

## Orientation

Land cover describes observable surface features. Land use describes activities or purposes associated with the area. Historical landscape comparison requires aligning geometry, dates, seasons and classification methods before attributing a difference to change on the ground.

**Which records support an inference about prior use?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `land-cover-class` | Which material or vegetation is observed? | visible surface and classification scheme |
| `land-use-category` | How is the parcel used during the target period? | activity and evidence of purpose |
| `image-vintage` | Which conditions shaped what could be seen? | acquisition date, season and resolution |
| `land-cover-transition` | Where did a supported change occur between observations? | matched area and class change |
| `historical-land-use-inference` | Which explanation of the change fits the evidence? | records, alternatives and uncertainty |

## Root factorization

```text
landscape-change
  := visible surface and classification scheme
   x activity and evidence of purpose
   x acquisition date, season and resolution
   x matched area and class change
   x records, alternatives and uncertainty
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Visible cover and economic use | appearance of a parcel | Look for independent evidence of activity where similar cover could serve different uses. |

## Dependencies and stopping boundary

Geography and ecosystems supply environmental categories. This question concerns the reconstruction of earlier land use from observations with differing coverage and purpose.

## Selection procedure

**Worked example** · A summer photograph shows grass across a parcel. A winter image taken years earlier shows bare ground. The local register describes seasonal grazing in both periods.

Compare images from similar seasons, align parcel boundaries and check the register's dates before claiming abandonment or conversion.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Land cover map | Test the path from a visible change to an inference about use. |

## Failure signs

Images from different seasons establish a permanent land use change without further evidence.

## Cross-references

- [Geographic Place, Environment, Weather, Climate, Earth System, and Environmental Change](geographic-place-environment-weather-climate-earth-system-environmental-change.md)
- [Ecosystem, Habitat, Ecological Niche, Food Web, and Ecological Interdependence](ecosystem-habitat-niche-food-web-interdependence.md)

## Sources and provenance

- [Mapping Land Use and Land Cover · U.S. Geological Survey](https://www.usgs.gov/centers/eros/mapping-land-use-and-land-cover) · usgs.gov
- [Tracking Change Across Time and Space · U.S. Geological Survey](https://www.usgs.gov/special-topics/lcmap/tracking-change-across-time-and-space) · usgs.gov

The example is synthetic. The comparison is an editorial application of the cited material.
