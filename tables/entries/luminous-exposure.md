# Luminous exposure over a display period

Status: candidate anchor entry

## Orientation

Luminous exposure accumulates illuminance over time. For a period with constant illuminance, multiply the reading by its duration. For several such periods, add their contributions. A museum record may report the result in lux-hours.

**Can two different lighting schedules give the same number of lux-hours?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `exposure-plane` | Where does the light fall? | surface to which the record applies |
| `photometric-interval` | Which time span is included? | start, end and gaps in the record |
| `illuminance-history` | What illuminance applied in each part? | readings over time |
| `lux-hour-total` | What total follows for the period? | time integral of illuminance |
| `exposure-comparability` | What is held fixed between schedules? | common surface, interval and conventions |

## Root factorization

```text
luminous-exposure
  := surface to which the record applies
   x start, end and gaps in the record
   x readings over time
   x time integral of illuminance
   x common surface, interval and conventions
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Illuminance and accumulated exposure | both depend on light reaching a surface | Check whether the unit includes time and how the schedule was combined. |

## Dependencies and stopping boundary

Equal lux-hours can mask very different schedules and spectra. A photometric total alone cannot establish equal material change.

## Selection procedure

**Worked example** · An exercise uses 40 lux for three hours in one room and 60 lux for two hours in another, with zero light during the remaining hour.

Both give 120 lux-hours for the three-hour period. Their maximum illuminances differ.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Spot reading | Reconstruct a period total and identify missing hours. |

## Failure signs

One reading is multiplied by the full opening schedule despite recorded changes.

## Cross-references

- [Daylight distribution and visual comfort](architectural-daylighting.md)
- [Quantity Value, Numerical Value, Unit, Dimension, and Conversion](quantity-value-unit-conversion.md)
- [Observation grain and composite keys](observation-grain.md)
- [Illuminance at a surface](illuminance.md)

## Sources and provenance

- [Light, ultraviolet and infrared, Canadian Conservation Institute](https://www.canada.ca/en/conservation-institute/services/agents-deterioration/light.html?wbdisable=true) · www.canada.ca
- [Textiles and the Environment, Canadian Conservation Institute](https://www.canada.ca/en/conservation-institute/services/conservation-preservation-publications/canadian-conservation-institute-notes/textiles-environment.html) · www.canada.ca

The example is synthetic. The choice of distinctions and their application are editorial.
