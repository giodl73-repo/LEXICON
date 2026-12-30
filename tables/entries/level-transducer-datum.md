# A water-level sensor and its installation zero

Status: candidate anchor entry

## Orientation

Mark a stable vertical reference and read a graduated staff when accessible. A submersible pressure sensor adds a continuous record. Convert pressure relative to the surface into height of liquid above the sensing port. Correct for port elevation, account for air pressure in an absolute sensor and compare against the staff at several levels.

**How do I turn a low-cost pressure reading into a depth I can check?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `installation-zero` | Which mark defines the reported water level? | staff or survey datum |
| `sensing-port` | At what elevation does water act on the instrument? | mounting offset |
| `barometric-compensation` | How is changing atmospheric pressure removed? | vented reference or separate record |
| `staff-comparison` | How far is the corrected reading from a simultaneous staff value? | independent level check |
| `installation-drift` | Has the sensor or staff moved since alignment? | datum stability |

## Root factorization

```text
level-transducer-datum
  := staff or survey datum
   x mounting offset
   x vented reference or separate record
   x independent level check
   x datum stability
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Head over the sensor and depth to a bed | one water surface | Locate the sensing port relative to the bed. A changing bed can move independently of a fixed sensor. |

## Dependencies and stopping boundary

The pressure law converts the signal. Installation determines which height that signal can represent. Stage alone does not give stream discharge.

## Selection procedure

**Worked example** · The sensing port sits 100 millimeters above a flat floor. Its pressure reading corresponds to 700 millimeters of water.

Add the mounting height for a floor depth of 800 millimeters. Compare with a staff using the same floor mark and record any offset.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Instrument display | Recover the physical zero omitted from a sensor’s raw output. |

## Failure signs

Each reinstall appears to change the water level by exactly the change in bracket height.

## Cross-references

- [Measured building surveys and closure checks](survey-closure.md)
- [Error, Bias, Accuracy, Trueness, Precision, Resolution, and Calibration](measurement-quality.md)
- [Water-table change and groundwater storage](groundwater-storage.md)
- [Echo ranging and the round trip](echo-ranging.md)

## Sources and provenance

- [USGS, submersible pressure transducers](https://pubs.usgs.gov/twri/twri8a3/index.html) · pubs.usgs.gov
- [USGS, streamgaging basics](https://www.usgs.gov/mission-areas/water-resources/science/streamgaging-basics) · www.usgs.gov

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
