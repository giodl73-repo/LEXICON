# Porosity, permeability and groundwater movement

Status: candidate anchor entry

## Orientation

Porosity measures void space. Flow also depends on how pores connect and how readily the fluid moves through the material. Hydraulic conductivity incorporates properties of fluid and medium. In a saturated Darcy model the magnitude of specific discharge is conductivity times hydraulic gradient along the flow path.

**Can a water-rich layer still transmit very little water?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `pore-fraction` | How much of the bulk volume is void? | total porosity |
| `effective-porosity` | Which voids participate in connected flow? | connected fraction |
| `intrinsic-permeability` | How readily does the pore geometry transmit fluid? | property of the medium |
| `hydraulic-conductivity` | How conductive is the medium for this fluid? | fluid and medium coefficient |
| `head-gradient` | What head change drives flow per unit length? | hydraulic gradient |

## Root factorization

```text
groundwater-transmission
  := total porosity
   x connected fraction
   x property of the medium
   x fluid and medium coefficient
   x hydraulic gradient
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Water storage and transmission | pore space matters | Compare connectivity and head difference before predicting movement from the amount stored. |

## Dependencies and stopping boundary

Specific discharge uses the full cross-section. Estimating mean pore-water speed additionally requires an effective porosity and a suitable flow model.

## Selection procedure

**Worked example** · Two saturated layers have the same porosity. One is fine clay and one is connected coarse sand.

Compare conductivity under the same fluid and gradient. Similar void fractions can accompany very different flow rates.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Aquifer diagram | Identify which extra observation turns a material description into a flow estimate. |

## Failure signs

A map ranks wells by total porosity alone and treats it as delivery rate.

## Cross-references

- [Water-table change and groundwater storage](groundwater-storage.md)
- [Matter and Load Measure](matter-load-measure.md)
- [Stock, Flow, Accumulation, Balance, and Conservation](stock-flow-balance.md)
- [Earthquake distance and the gap between arrivals](seismic-arrival-gap.md)

## Sources and provenance

- [USGS, aquifers and groundwater](https://www.usgs.gov/water-science-school/science/aquifers-and-groundwater) · www.usgs.gov
- [Physical Geology, groundwater](https://opentextbc.ca/wp-content/uploads/sites/298/2019/08/Physical-Geology-2nd-Ed-Chapter-14-Groundwater.pdf) · opentextbc.ca

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
