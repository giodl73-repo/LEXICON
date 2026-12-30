# Process capability and centering between limits

Status: candidate anchor entry

## Orientation

A stable process can be too variable or centered near a specification limit. For a common two-sided capability calculation, Cp divides the specification width by six process standard deviations. Cpk takes the smaller distance from the mean to a limit and divides by three standard deviations. Check stability, distributional assumptions and the estimate of spread first.

**Can a process be stable and still produce the wrong size?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `process-baseline` | Which period supports a stable process estimate? | reference production run |
| `specification-pair` | Which limits describe acceptable product? | external requirements |
| `capability-spread` | How does process spread compare with the allowed width? | potential capability Cp |
| `capability-centering` | How much room remains to the nearer specification limit? | centering-sensitive Cpk |
| `capability-assumptions` | What supports the chosen model of process variation? | conditions on interpretation |

## Root factorization

```text
process-capability
  := reference production run
   x external requirements
   x potential capability Cp
   x centering-sensitive Cpk
   x conditions on interpretation
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Control and specification limits | numbers flank a process measurement | One set characterizes expected process behavior. The other comes from a requirement for the product. |

## Dependencies and stopping boundary

A capability estimate has sampling uncertainty. Converting it to a predicted defect fraction needs a distributional model and evidence of process stability.

## Selection procedure

**Worked example** · A stable run has mean 19, standard deviation 1 and specification limits 10 and 22 in millimeters.

Cp is 12 divided by 6, or 2. The nearer limit is only 3 from the mean, giving Cpk of 1. The width alone hides the offset.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Capability report | Explain why two indices can disagree for the same stable production line. |

## Failure signs

The plant equates a quiet control chart with meeting the customer’s tolerances.

## Cross-references

- [Dimensional tolerances and permissible variation](dimensional-tolerance.md)
- [Process conformance and observed event sequences](process-conformance.md)
- [Mean, Median, Quantile, Variance, Standard Deviation, Standard Error, and Confidence Interval](statistical-summary-interval.md)
- [Acceptance sampling and the risk left in a passed lot](acceptance-sampling.md)

## Sources and provenance

- [NIST, process capability](https://www.itl.nist.gov/div898/handbook/pmc/section1/pmc16.htm) · www.itl.nist.gov
- [Ohio State, measurement and process capability](https://ximera.osu.edu/qcstats/QC_stats/STAT_QC-0100/main) · ximera.osu.edu

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
