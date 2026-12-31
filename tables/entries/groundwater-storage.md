# Water-table change and groundwater storage

Status: candidate anchor entry

## Orientation

Water level in a well reflects hydraulic conditions at the monitored interval. In an unconfined aquifer a representative water-table change can inform a storage estimate when area and specific yield are known. A confined pressure change calls for a different interpretation.

**When can a change in well level be used to estimate a change in groundwater storage?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `well-completion-interval` | Which part of the system does the well sample? | screened depths and water-bearing unit |
| `water-table-fluctuation` | What level difference is being interpreted? | change in the unconfined water surface |
| `specific-yield` | How much water can drain from the material? | gravity-drainable volume fraction |
| `aquifer-footprint` | Where is the inferred change applied? | area represented by the change |
| `groundwater-storage-estimate` | What volume change follows under the model? | area, water-table change and storage property |

## Root factorization

```text
groundwater-storage
  := screened depths and water-bearing unit
   x change in the unconfined water surface
   x gravity-drainable volume fraction
   x area represented by the change
   x area, water-table change and storage property
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Hydraulic head change and storage change | a change in water level | Identify the aquifer conditions and storage property before converting meters of level change into volume. |

## Dependencies and stopping boundary

The stock entry defines storage. The well observation measures a level. Translating between them depends on the aquifer and interval, and recharge also requires accounting for other flows.

## Selection procedure

**Worked example** · A representative unconfined water table drops 0.2 meters over 1,000 square meters with assumed specific yield 0.1.

The simple estimate gives a loss of 20 cubic meters. Revisit the footprint and drainage assumptions before applying it elsewhere.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Well level chart | Check which storage model connects a level change to a volume. |

## Failure signs

A one-meter decline is treated as a one-meter layer of water removed across the entire district.

## Cross-references

- [Stock, Flow, Accumulation, Balance, and Conservation](stock-flow-balance.md)
- [Geographic Place, Environment, Weather, Climate, Earth System, and Environmental Change](geographic-place-environment-weather-climate-earth-system-environmental-change.md)
- [Water withdrawal, return and consumption](water-withdrawal-consumption.md)

## Sources and provenance

- [USGS GWRP: Techniques/Methods -Water-Table Fluctuation (WTF) Method](https://water.usgs.gov/ogw/gwrp/methods/wtf/estimating_sy.html) · water.usgs.gov
- [Water Q&A: Is measuring water in a well like measuring a stream? — U.S. Geological Survey](https://www.usgs.gov/water-science-school/science/water-qa-measuring-water-a-well-measuring-a-stream) · www.usgs.gov
- [Groundwater Storage and the Water Cycle — U.S. Geological Survey](https://www.usgs.gov/water-science-school/science/groundwater-storage-and-water-cycle) · www.usgs.gov

The example is synthetic. The choice of distinctions and their application are editorial.
