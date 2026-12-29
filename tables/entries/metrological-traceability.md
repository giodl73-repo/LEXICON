# Metrological traceability and the calibration chain

Status: candidate anchor entry

## Orientation

Metrological traceability belongs to a measurement result. Each calibration in a documented chain contributes uncertainty. The same balance can produce results with different support if the working standard or the procedure changes.

**Which chain of calibrations connects this result to its reference?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `traceability-endpoint` | Where must the chain terminate? | specified reference and date |
| `calibration-hierarchy` | Which standard was used at each level? | ordered comparisons of standards |
| `working-standard-link` | Which standard reached the working instrument? | local standard and instrument record |
| `chain-uncertainty` | What uncertainty did each comparison introduce? | uncertainty contributions at each link |
| `result-linkage` | Which record attaches the chain to this result? | reading identifier and procedure |

## Root factorization

```text
metrological-traceability
  := specified reference and date
   x ordered comparisons of standards
   x local standard and instrument record
   x uncertainty contributions at each link
   x reading identifier and procedure
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Calibration and traceability | relation to a standard | Start at the result and follow every comparison to the stated reference. One local calibration describes a single link. |

## Dependencies and stopping boundary

Calibration describes a comparison under specified conditions. This entry follows its place in the chain. Judging fitness for a particular tolerance also requires the resulting uncertainty.

## Selection procedure

**Worked example** · A workshop calibrates two balances on consecutive days. A certificate covers the first balance but a report quotes it for the second.

Match the serial number and date before tracing the standard named by the matching certificate.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Calibration certificate | Follow a reading through the working standard to the named reference. |

## Failure signs

A logo on the instrument stands in for the chain associated with a reported mass.

## Cross-references

- [Error, Bias, Accuracy, Trueness, Precision, Resolution, and Calibration](measurement-quality.md)
- [Probability, Risk, and Uncertainty](probability-risk-uncertainty.md)
- [Reference material and certified property value](reference-material.md)

## Sources and provenance

- [JCGM VIM 2.41, Metrological traceability](https://jcgm.bipm.org/vim/en/2.41.html) · jcgm.bipm.org
- [JCGM VIM 2.42, Metrological traceability chain](https://jcgm.bipm.org/vim/en/2.42.html) · jcgm.bipm.org
- [Issues in calibration](https://www.itl.nist.gov/div898/handbook/mpc/section3/mpc31.htm) · www.itl.nist.gov

The example is synthetic. The choice of distinctions and their application are editorial.
