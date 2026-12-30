# Digital resolution and a trustworthy reading

Status: candidate anchor entry

## Orientation

An ideal converter divides a finite input span into code bins. With b bits there are two to the power b possible codes. A smaller step can distinguish closer inputs under favorable conditions. Noise, calibration error, offset and drift can exceed that step. Check the complete measuring chain against known values.

**Does an extra display digit make a measurement more accurate?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `measurement-span` | Which physical range maps to the code span? | input interval |
| `code-count` | How many output levels are available? | nominal resolution |
| `code-step` | How much input corresponds to one ideal bin? | nominal increment |
| `display-datum` | Which physical zero was used in the displayed reading? | reference origin |
| `reference-deviation` | How far does the measured value fall from a known input? | observed accuracy check |

## Root factorization

```text
instrument-resolution
  := input interval
   x nominal resolution
   x nominal increment
   x reference origin
   x observed accuracy check
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Resolution and accuracy | both can be described in the same unit | Compare the smallest indicated step with the error at a known input. Changing one need not change the other. |

## Dependencies and stopping boundary

The general measurement entry names accuracy and precision. An instrument review must identify which hardware, range or display setting limits the actual resolution.

## Selection procedure

**Worked example** · A 10-bit converter spans 1,024 millimeters with ideal one-millimeter bins. A known 500-millimeter level displays 507.

The observed discrepancy is seven bins. Printing another decimal place does not remove it. Inspect calibration and offsets.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Specification sheet | Calculate the size of a code bin and compare it with independent error. |

## Failure signs

A procurement team accepts a biased gauge because its screen displays tenths.

## Cross-references

- [Error, Bias, Accuracy, Trueness, Precision, Resolution, and Calibration](measurement-quality.md)
- [Uncertainty budget and component contributions](uncertainty-budget.md)
- [Metrological traceability and the calibration chain](metrological-traceability.md)
- [A water-level sensor and its installation zero](level-transducer-datum.md)

## Sources and provenance

- [NI, accuracy, sensitivity, precision and noise](https://www.ni.com/en/shop/data-acquisition/measurement-fundamentals/analog-fundamentals/analog-sample-quality--accuracy--sensitivity--precision--and-noi.html) · www.ni.com
- [Analog Devices, converters for signal conditioning](https://www.analog.com/media/en/training-seminars/design-handbooks/ADCs_for_Signal_Conditioning_chapter8.pdf) · www.analog.com

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
