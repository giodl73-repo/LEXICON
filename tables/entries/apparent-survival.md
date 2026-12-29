# Apparent survival and permanent departure

Status: candidate anchor entry

## Orientation

Apparent survival in a local marked population combines survival with remaining available in the study area. Permanent emigration can remove a living animal from that population. Imperfect detection introduces a further reason for a missed encounter.

**Does disappearance from the study area establish death?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `survival-interval` | Across which dates must the animal stay alive? | elapsed time between two occasions |
| `local-retention` | Did the animal remain within the study area? | continued membership in the study population |
| `permanent-emigration` | Could a live animal permanently leave the frame? | departure beyond the future observation frame |
| `resighting-probability` | How many local survivors could be missed? | chance of observing an available individual |
| `apparent-survival-estimate` | Which losses remain inseparable in the estimate? | survival together with retention under a model |

## Root factorization

```text
apparent-survival
  := elapsed time between two occasions
   x continued membership in the study population
   x departure beyond the future observation frame
   x chance of observing an available individual
   x survival together with retention under a model
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Death and departure | absence from subsequent local records | Look for evidence outside the local frame or a design that distinguishes fates. |

## Dependencies and stopping boundary

A sampling frame defines the observed area. Apparent survival concerns what continued inclusion in that frame means for a biological survival estimate.

## Selection procedure

**Worked example** · A banded bird disappears from an island register and later appears at a mainland nesting site.

Treat its island absence as compatible with survival. Keep the mainland identification with the encounter history.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Return-rate chart | Specify the area and distinguish detection, local retention and survival. |

## Failure signs

Every missing band is coded as a death.

## Cross-references

- [Probability, Risk, and Uncertainty](probability-risk-uncertainty.md)
- [Population, Sample, Estimand, Estimate, and Generalization](sampling-generalization.md)
- [Marked encounters and population estimates](capture-recapture.md)

## Sources and provenance

- [USGS, population dynamics of Northern Great Plains piping plovers](https://pubs.usgs.gov/of/2020/1152/ofr20201152.pdf#page=86) · pubs.usgs.gov
- [Capture-Mark-Recapture Science — U.S. Geological Survey](https://www.usgs.gov/centers/eesc/science/capture-mark-recapture-science?qt-science_center_objects=0) · www.usgs.gov

The example is synthetic. The choice of distinctions and their application are editorial.
