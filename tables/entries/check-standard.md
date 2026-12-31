# Check standard and measurement process control

Status: candidate anchor entry

## Orientation

A check standard is a stable item measured repeatedly as part of routine work. Its sequence helps distinguish a change in the measuring process from a change in the items measured. The comparison depends on the check item remaining suitable.

**Does the check standard show a change in the measuring process?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `check-artifact` | Which item will recur throughout the series? | stable item and property |
| `control-history` | What behavior supplied the reference history? | prior readings under stable conditions |
| `check-frequency` | When does a run include the test item? | locations in the work sequence |
| `control-departure` | Did the check meet the stated decision rule? | observed value and control limits |
| `artifact-substitution` | Can a replacement continue the earlier series? | replacement history and overlap |

## Root factorization

```text
check-standard
  := stable item and property
   x prior readings under stable conditions
   x locations in the work sequence
   x observed value and control limits
   x replacement history and overlap
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Check standard and calibration standard | repeated use of a known item | Ask whether the item provides the calibration relation or independently follows performance through time. |

## Dependencies and stopping boundary

Monitoring describes the general feedback loop. The concern here is whether one recurring artifact makes readings comparable between work sessions. A maintenance decision follows a separate rule.

## Selection procedure

**Worked example** · A gauge chart jumps the morning a new check block arrives. Both blocks carry the same nominal length.

Look for side-by-side readings of the old and new blocks before attributing the jump to the gauge.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Run chart | Preserve the identity and handling history of the check item. |

## Failure signs

A fresh block silently inherits its predecessor's control history.

## Cross-references

- [Objective, Control, Monitoring, and Response](control-monitoring-response.md)
- [Maintenance interval and intervention threshold](maintenance-threshold.md)
- [Metrological traceability and the calibration chain](metrological-traceability.md)

## Sources and provenance

- [What is a check standard?](https://itl.nist.gov/div898/handbook/mpc/section1/mpc12.htm) · itl.nist.gov
- [Remedial actions](https://itl.nist.gov/div898/handbook/mpc/section2/mpc224.htm) · itl.nist.gov
- [What are the important issues?](https://www.itl.nist.gov/div898/handbook/mpc/section4/mpc41.htm) · www.itl.nist.gov

The example is synthetic. The choice of distinctions and their application are editorial.
