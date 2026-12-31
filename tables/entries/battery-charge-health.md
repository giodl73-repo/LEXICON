# Battery charge and remaining capacity

Status: candidate anchor entry

## Orientation

State of charge describes how full a battery is relative to a defined capacity. A capacity-based state of health compares measured full capacity with a reference such as beginning-of-life capacity under comparable conditions. A battery can be full relative to a smaller present capacity. Health indicators can also track resistance or power capability.

**How can a fully charged battery deliver much less than it did when new?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `charge-reference` | Which present capacity defines the full state? | charge denominator |
| `remaining-charge` | How much charge is available at this instant? | instantaneous inventory |
| `capacity-baseline` | What full capacity was recorded in the reference condition? | original capacity |
| `capacity-retention` | How much of that capacity remains under the agreed test? | capacity-based health ratio |
| `battery-test-basis` | Which temperatures, rates and endpoints are comparable? | test protocol |

## Root factorization

```text
battery-charge-health
  := charge denominator
   x instantaneous inventory
   x original capacity
   x capacity-based health ratio
   x test protocol
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Full today and as much as new | both can appear as percentages | Inspect which denominator the percentage uses. A full indicator can refer to the reduced present capacity. |

## Dependencies and stopping boundary

Available charge in ampere-hours and usable energy in watt-hours require a voltage history to connect them. A duration estimate also needs the load.

## Selection procedure

**Worked example** · A pack originally delivered 50 ampere-hours on the specified test. Today a comparable full test yields 40 ampere-hours.

Capacity retention is 80 percent. With all 40 available it can still show 100 percent charge under a present-capacity convention.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Battery indicator | Recover the reference capacity behind two percentages that appear to disagree. |

## Failure signs

An owner treats a full icon as evidence that capacity loss is impossible.

## Cross-references

- [Storage power, usable energy and discharge duration](storage-discharge-duration.md)
- [Round-trip efficiency of energy storage](storage-round-trip-efficiency.md)
- [Reliability, Availability, Maintainability, Resilience, and Recovery](dependability-reliability-availability-resilience.md)
- [Calendar aging and cycling in battery comparisons](battery-aging-history.md)

## Sources and provenance

- [Sandia, energy storage management systems](https://www.sandia.gov/app/uploads/sites/163/2023/01/ESHB2020_Ch15_ESMS_Nguyen.pdf) · www.sandia.gov
- [Department of Energy, energy storage performance assessment](https://www.energy.gov/sites/default/files/2022-09/2022%20Grid%20Energy%20Storage%20Technology%20Cost%20and%20Performance%20Assessment.pdf) · www.energy.gov
- [US Department of Energy, usable battery energy](https://www.energy.gov/documents/chapter13-electricpdf) · www.energy.gov

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
