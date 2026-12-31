# Composite soil samples and management zones

Status: candidate anchor entry

## Orientation

A composite combines comparable portions from several locations within an area intended to receive one interpretation. Use the sampling depth and method specified for the test. Separate zones with different histories or unusual conditions when the goal is a separate decision for each. A mixed result cannot recover the original locations.

**Can a single soil test stand for an entire field?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `soil-management-zone` | Which area shares a history and decision? | target zone |
| `core-pattern` | Where were increments taken within that zone? | spatial sampling pattern |
| `sampling-depth` | Which soil layer does each increment represent? | common depth interval |
| `composite-mixing` | What contribution does each increment make? | combination method |
| `hotspot-separation` | Which unusual sites require separate interpretation? | exception handling |

## Root factorization

```text
composite-soil-sample
  := target zone
   x spatial sampling pattern
   x common depth interval
   x combination method
   x exception handling
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Composite and individual sample | a lab receives one container | Recover how many sites contributed and whether their values can still be distinguished. |

## Dependencies and stopping boundary

A representative composite can estimate a zone-level property under a specified protocol. Mapping small patches requires location-specific evidence.

## Selection procedure

**Worked example** · A former loading yard sits beside a field with a different management history. The planned decision concerns the field alone.

Use multiple field locations at the requested depth and keep the yard out of the field composite. Record it as a separate area if it needs its own assessment.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Laboratory result | Identify the spatial decision lost when unlike areas are mixed. |

## Failure signs

One blended test is used to publish a detailed map of variation within the field.

## Cross-references

- [Population, Sample, Estimand, Estimate, and Generalization](sampling-generalization.md)
- [Available water capacity and root-zone depletion](available-soil-water.md)
- [Field blanks and contamination attribution](field-blank.md)
- [Seeding rate and the stand that emerges](crop-stand-density.md)

## Sources and provenance

- [Minnesota Extension, collecting soil samples](https://apps.extension.umn.edu/agriculture/nutrient-management/docs/SF-990-1.pdf) · apps.extension.umn.edu
- [Penn State Extension, interpreting soil test reports](https://extension.psu.edu/interpreting-your-soil-test-reports) · extension.psu.edu

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
