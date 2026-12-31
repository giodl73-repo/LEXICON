# Field blanks and contamination attribution

Status: candidate anchor entry

## Orientation

A blank accompanies specified parts of collection, handling or analysis without the target contribution from the sampled environment. A signal in a blank raises a question about those shared steps. Attribution depends on which routes the blank and sample shared.

**Which part of a sampling route can a blank put in question?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `blank-source` | What background was present at the start? | starting material and prior check |
| `blank-exposure-path` | Which operations did this blank experience? | handling steps shared with samples |
| `blank-detection` | What response appeared in the blank? | reported signal and reporting rule |
| `blank-association` | Which sample records share the relevant route? | sample group and time window |
| `contamination-attribution` | What additional comparison could localize the source? | candidate sources and comparison blanks |

## Root factorization

```text
field-blank
  := starting material and prior check
   x handling steps shared with samples
   x reported signal and reporting rule
   x sample group and time window
   x candidate sources and comparison blanks
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Field and equipment blanks | checks made outside the routine sample | Reconstruct contact with containers, equipment and surroundings before assigning the signal to any one stage. |

## Dependencies and stopping boundary

Experimental comparison describes the logic of a control. Here the route determines which possible contributions the control can reveal. An adjustment to a result needs a separate documented rule.

## Selection procedure

**Worked example** · A blank that passed through a sampler has a reported signal. A sealed transport blank from the same shipment does not.

Investigate handling steps unique to the first blank. The pair alone cannot identify the responsible surface.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Quality control register | Trace a suspect contribution only across operations the blank shared. |

## Failure signs

Every observation in a shipment receives the same numerical correction after one blank shows a signal.

## Cross-references

- [Experimental manipulation and observational comparison](experimental-comparison.md)
- [Error, Bias, Accuracy, Trueness, Precision, Resolution, and Calibration](measurement-quality.md)
- [Check standard and measurement process control](check-standard.md)

## Sources and provenance

- [Design, analysis, and interpretation of field quality-control data for water-sampling projects — U.S. Geological Survey](https://www.usgs.gov/publications/design-analysis-and-interpretation-field-quality-control-data-water-sampling-projects) · www.usgs.gov
- [Quality-Control Design for Surface-Water Sampling in the National Water-Quality Network](https://pubs.usgs.gov/of/2018/1018/ofr20181018.pdf#page=10) · pubs.usgs.gov

The example is synthetic. The choice of distinctions and their application are editorial.
