# Energy service and conversion loss

Status: candidate anchor entry

## Orientation

An energy service is the useful outcome sought, such as illumination for a specified area and time. Conversion efficiency compares energy flows across a defined boundary. Comparing services requires matching the outcome as well as accounting for the energy.

**What input and boundary produce the useful output?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `delivered-energy` | What energy crosses the selected input boundary? | carrier, amount and metering point |
| `useful-energy-output` | Which part of the output is counted as useful? | output form and functional criterion |
| `conversion-loss` | Where does the remaining input go over the interval? | other transfers and storage change |
| `end-use-service` | What task is accomplished for the user? | service quantity and quality |
| `energy-intensity` | How much input accompanies one defined unit of activity? | energy input per activity unit |

## Root factorization

```text
energy-service
  := carrier, amount and metering point
   x output form and functional criterion
   x other transfers and storage change
   x service quantity and quality
   x energy input per activity unit
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Lower input and greater efficiency | smaller meter reading | Hold the useful output and boundary comparable before interpreting a reduction. |

## Dependencies and stopping boundary

Work and energy supply physical quantities. This entry distinguishes conversion accounting from delivering a comparable service and identifies what an intensity ratio leaves out.

## Selection procedure

**Worked example** · A gallery uses half as much lighting energy after closing half its rooms. The remaining rooms keep the same hours and lighting level.

Compare energy per illuminated area-hour at the same lighting quality. Include changes in operating time and lit area before interpreting the meter total.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Energy bill | Relate input and output to the amount and quality of service delivered. |

## Failure signs

A drop in opening hours appears as an improvement in conversion efficiency.

## Cross-references

- [Work, Energy, and Power](work-energy-power.md)
- [Stock, Flow, Accumulation, Balance, and Conservation](stock-flow-balance.md)

## Sources and provenance

- [Energy Efficiency vs. Energy Intensity · Department of Energy](https://www.energy.gov/cmei/energy-efficiency-vs-energy-intensity) · energy.gov
- [Energy Intensity Indicators: Terminology and Definitions · Department of Energy](https://www.energy.gov/cmei/energy-intensity-indicators-terminology-and-definitions) · energy.gov

The example is synthetic. The comparison is an editorial application of the cited material.
