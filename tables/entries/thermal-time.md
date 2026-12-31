# Growing degree days and crop development

Status: candidate anchor entry

## Orientation

Growing degree days accumulate temperature contributions under a stated rule. The base temperature, any bounds, start event and temperature unit determine the total. A crop model relates that total to development for a particular crop and setting.

**Can two crops be compared by accumulated heat?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `thermal-base` | Which base temperature defines a contribution? | lower development threshold in the model |
| `daily-heat-contribution` | How is each day counted? | temperature calculation and bounds |
| `accumulation-origin` | When did the running total begin? | planting, emergence or another start |
| `thermal-sum` | How much modeled heat accumulated? | cumulative contribution in specified units |
| `stage-calibration` | Which observations connect the sum to this growth stage? | observed stages and applicable crop model |

## Root factorization

```text
thermal-time
  := lower development threshold in the model
   x temperature calculation and bounds
   x planting, emergence or another start
   x cumulative contribution in specified units
   x observed stages and applicable crop model
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Equal calendar age and equal thermal time | days elapsed since a start | Calculate daily contributions under a common rule and compare the resulting sums. |

## Dependencies and stopping boundary

A climate anomaly measures departure from a baseline. Thermal time accumulates contributions relative to a development rule. Neither quantity proves flowering on a particular date.

## Selection procedure

**Worked example** · Under a rule using positive daily means above 10 degrees Celsius, means of 12 and 16 contribute 2 and 6 degree days.

Record eight Celsius degree days across the two days. Check the crop and stage definition before inferring development.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Planting log | Report the formula, temperature unit and starting event with the total. |

## Failure signs

Two heat totals are ranked despite different bases or starting stages.

## Cross-references

- [Climate baseline and anomaly](climate-anomaly.md)
- [Thermal Quantity](thermal-quantity.md)
- [Instant, Duration, Interval, Deadline, and Schedule](temporal-organization.md)
- [Plant phenophase and onset](plant-phenophase.md)

## Sources and provenance

- [Understanding Growing Degree Days](https://extension.psu.edu/understanding-growing-degree-days) · extension.psu.edu
- [Corn growth and development — UMN Extension](https://extension.umn.edu/agriculture/crop-production/corn/growth-and-development) · extension.umn.edu

The example is synthetic. The choice of distinctions and their application are editorial.
