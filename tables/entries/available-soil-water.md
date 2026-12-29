# Available water capacity and root-zone depletion

Status: candidate anchor entry

## Orientation

Available water capacity conventionally spans the difference between field capacity and permanent wilting point. The depth of rooted soil and its layers determine the size of the store. Current depletion expresses how far the store has fallen from a reference state.

**How much water can the rooted soil supply under the stated convention?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `field-capacity` | What upper reference does the account use? | water content after substantial drainage |
| `permanent-wilting-point` | Which lower boundary is used? | lower water content convention for availability |
| `available-water-capacity` | How large is the conventional accessible fraction? | difference between the two water contents |
| `effective-rooting-depth` | Which thickness contributes to the available store? | soil layers assigned to the root zone |
| `root-zone-depletion` | How much has left the reference store? | water deficit relative to field capacity |

## Root factorization

```text
available-soil-water
  := water content after substantial drainage
   x lower water content convention for availability
   x difference between the two water contents
   x soil layers assigned to the root zone
   x water deficit relative to field capacity
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Total soil water and available water | water in the same profile | Identify the lower reference and restrict the calculation to the effective rooting depth. |

## Dependencies and stopping boundary

Stock refers to all water inside a boundary. Available water capacity defines a bounded portion of that stock under a plant and soil convention.

## Selection procedure

**Worked example** · A half-meter rooted layer has volumetric fractions of 0.30 at field capacity and 0.14 at the lower reference.

The difference of 0.16 across 500 millimeters gives 80 millimeters of capacity. Current content determines depletion.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Soil profile | Give each layer's water range and rooted thickness. |

## Failure signs

The capacity is recorded as today's remaining water without a current reading.

## Cross-references

- [Stock, Flow, Accumulation, Balance, and Conservation](stock-flow-balance.md)
- [Organism, Cell, Gene, Development, Metabolism, and Disease Mechanism](organism-cell-gene-development-metabolism-disease-mechanism.md)
- [Reference and crop evapotranspiration](crop-evapotranspiration.md)

## Sources and provenance

- [Soil properties — UMN Extension](https://extension.umn.edu/natural-resources/conservation/agricultural-soil-and-water/soil-properties) · extension.umn.edu
- [Basics of irrigation scheduling — UMN Extension](https://extension.umn.edu/natural-resources/conservation/agricultural-soil-and-water/basics-of-irrigation-scheduling) · extension.umn.edu

The example is synthetic. The choice of distinctions and their application are editorial.
