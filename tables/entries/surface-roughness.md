# Surface roughness and profile statistics

Status: candidate anchor entry

## Orientation

A roughness value summarizes a selected surface profile under stated measurement conditions. Different parameters weight peaks and valleys differently. The direction of the trace and the way longer variations are filtered matter.

**Can two finishes be compared by their roughness numbers?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `profile-direction` | Which way did the trace cross the marks? | direction relative to the surface lay |
| `roughness-filter` | What range of features was retained? | profile after separation of longer variations |
| `roughness-parameter` | Which statistic describes the profile? | specified summary of deviations |
| `roughness-value` | What magnitude is reported? | value in the stated length unit |
| `texture-sampling` | Which patches supplied the traces? | coverage of the surface |

## Root factorization

```text
surface-roughness
  := direction relative to the surface lay
   x profile after separation of longer variations
   x specified summary of deviations
   x value in the stated length unit
   x coverage of the surface
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Arithmetic and root mean square roughness | deviations over a profile | Check the statistic before treating two numbers in the same unit as equivalent. |

## Dependencies and stopping boundary

A wear test concerns change under use. A profile describes the sampled texture. Similar averages can conceal very different isolated scratches.

## Selection procedure

**Worked example** · Two traces have the same reported average. One runs along tool marks and the other across them.

Repeat in a common direction before inferring that the finishes match.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Finish callout | Keep parameter and trace conditions attached to a value. |

## Failure signs

A roughness number is quoted without the parameter symbol.

## Cross-references

- [Friction, sliding distance and wear](friction-and-wear.md)
- [Error, Bias, Accuracy, Trueness, Precision, Resolution, and Calibration](measurement-quality.md)
- [Metrological traceability and the calibration chain](metrological-traceability.md)
- [Clearance fits and mating dimensions](clearance-fit.md)

## Sources and provenance

- [Surface Finish Metrology Tutorial](https://www.nist.gov/system/files/documents/calibrations/89-4088.pdf#page=7) · www.nist.gov
- [Methods of Characterizing Surface Topography](https://www.nist.gov/sites/default/files/documents/calibrations/osa-92.pdf#page=5) · www.nist.gov
- [NIST surface roughness and step height calibrations](https://www.nist.gov/publications/nist-surface-roughness-and-step-height-calibrations-measurement-conditions-and-sources) · www.nist.gov

The example is synthetic. The choice of distinctions and their application are editorial.
