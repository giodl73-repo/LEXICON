# Drainage divides and contributing area

Status: candidate anchor entry

## Orientation

A drainage area is defined relative to an outlet. Moving the outlet across a confluence changes which tributaries count. A published hydrologic unit may describe only one part of the total upstream area.

**Which land area drains to this particular outlet?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `pour-point` | Where is flow being collected? | outlet location and stream reach |
| `drainage-divide` | What separates neighboring surface drainage areas? | terrain boundary separating flow directions |
| `upstream-catchment` | Which tributaries enter above the point? | network traced to the outlet |
| `noncontributing-area` | Which patches retain water inside the boundary? | internal drainage and flow conditions |
| `runoff-depth-equivalent` | What depth does the outlet volume imply over the adopted area? | event volume and contributing area |

## Root factorization

```text
drainage-area
  := outlet location and stream reach
   x terrain boundary separating flow directions
   x network traced to the outlet
   x internal drainage and flow conditions
   x event volume and contributing area
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| An incremental unit and total upstream area | a mapped drainage polygon | Trace the stream through every upstream unit. A polygon beside the gauge can exclude remote tributaries. |

## Dependencies and stopping boundary

Regionalization explains boundary choices. Here a specified outlet organizes connected drainage. Engineered transfers and subsurface pathways may require an additional water budget.

## Selection procedure

**Worked example** · A gauge sits below two tributaries draining 30 and 20 square kilometers. Its immediate reach drains a further five.

For disjoint contributing areas use 55 square kilometers. Using only the last five inflates the equivalent depth elevenfold.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Basin outline | Recover the full upstream network for a gauge before normalizing its flow. |

## Failure signs

The hydrologic unit containing the gauge is used as the whole drainage area by default.

## Cross-references

- [Region and regionalization](regionalization.md)
- [Spatial accessibility and catchment](spatial-catchment.md)
- [Interbasin transfers and service territories](interbasin-water-transfer.md)

## Sources and provenance

- [Watersheds and Drainage Basins — U.S. Geological Survey](https://www.usgs.gov/water-science-school/science/watersheds-and-drainage-basins) · www.usgs.gov
- [Drainage Area — USGS Water Data Themes: Hydrofabric](https://water.usgs.gov/themes/hydrofabric/drainage-area/) · water.usgs.gov
- [Federal Standards and Procedures for the National Watershed Boundary Dataset (WBD)](https://pubs.usgs.gov/tm/11/a3/pdf/tm11-a3_3ed.pdf#page=23) · pubs.usgs.gov

The example is synthetic. The choice of distinctions and their application are editorial.
