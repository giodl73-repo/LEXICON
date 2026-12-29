# Station history and climate record homogenization

Status: candidate anchor entry

## Orientation

A long weather record joins observations taken under particular instruments, exposure conditions and practices. A nonclimatic break can mimic a shift in local climate. Homogenization uses evidence about the record and comparisons with other series to assess such breaks.

**Could a step in the temperature series reflect a station change?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `station-history` | What changed in how the series was collected? | moves, instruments and observation practices |
| `candidate-breakpoint` | Where does the record appear to change level? | timing and size of a discontinuity |
| `neighbor-comparison` | What do comparable stations show at the same time? | overlap and shared regional variability |
| `inhomogeneity-adjustment` | Which part of the discontinuity is treated as nonclimatic? | estimated effect of the observation change |
| `adjustment-uncertainty` | How strongly does the result depend on the correction? | alternative explanations and sensitivity |

## Root factorization

```text
station-homogeneity
  := moves, instruments and observation practices
   x timing and size of a discontinuity
   x overlap and shared regional variability
   x estimated effect of the observation change
   x alternative explanations and sensitivity
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| A regional shift and a station break | a change in the average reading | Compare differences with nearby records before and after the change. Check the observation history for a coinciding event. |

## Dependencies and stopping boundary

A climate anomaly compares a value with a baseline. Homogeneity concerns whether changes in observation conditions alter that comparison. A documented move alone cannot determine an adjustment.

## Selection procedure

**Worked example** · A station moves from a hill to a valley in the year its average minimum drops. Nearby stations show no comparable step.

Examine overlap and daily exposure differences. Preserve the observed and adjusted series with the reason for any correction.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Station trend plot | Inspect the observation history and neighboring series alongside the trend. |

## Failure signs

Changing the reference period is assumed to repair an instrument discontinuity.

## Cross-references

- [Climate baseline and anomaly](climate-anomaly.md)
- [Replication and reproducibility](replication-reproducibility.md)
- [Spatial interpolation and station support](spatial-interpolation.md)

## Sources and provenance

- [Global Historical Climatology Network monthly (GHCNm) — National Centers for Environmental Information (NCEI)](https://www.ncei.noaa.gov/products/land-based-station/global-historical-climatology-network-monthly) · www.ncei.noaa.gov
- [Menne, Williams and Palecki, On the reliability of the U.S. surface temperature record](https://www.ncei.noaa.gov/pub/data/ushcn/papers/menne-etal2010.pdf#page=1) · www.ncei.noaa.gov

The example is synthetic. The choice of distinctions and their application are editorial.
