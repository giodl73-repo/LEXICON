# Electric mileage, range and charging losses

Status: candidate anchor entry

## Orientation

Consumption in kilowatt-hours per distance and distance per kilowatt-hour are reciprocal forms when they use the same boundary. A battery display and a recharge meter need not share one. Wall energy can include charging losses. Range also depends on usable stored energy, load, weather and the driving cycle.

**Why can energy from the wall exceed the energy shown for a trip?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `driving-cycle` | Which route, speed and conditions define the trip? | operating profile |
| `charge-boundary` | Where is electrical input measured? | wall or battery accounting |
| `trip-intensity` | How many kilowatt-hours are spent per distance? | consumption rate |
| `distance-efficiency` | What distance is covered per unit of energy? | reciprocal performance |
| `range-assumption` | How much usable charge and which future conditions are assumed? | range projection |

## Root factorization

```text
vehicle-energy-intensity
  := operating profile
   x wall or battery accounting
   x consumption rate
   x reciprocal performance
   x range projection
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Range and energy efficiency | both affect how far a car can go | Hold battery capacity fixed to compare rates. Hold the rate fixed to see the effect of usable capacity. |

## Dependencies and stopping boundary

An official label has a test basis. A trip display can be useful without matching a recharge-based measurement under different conditions.

## Selection procedure

**Worked example** · A van travels 100 miles using 25 kilowatt-hours from the pack. Restoring its starting charge takes 28 kilowatt-hours at the wall.

The pack figure gives four miles per kilowatt-hour. The wall figure gives about 3.57. Compare like boundaries before alleging a discrepancy.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Vehicle label | Reconcile two rates by placing the energy meter and matching the state of charge. |

## Failure signs

A buyer multiplies a wall-based efficiency by pack capacity and expects an exact range.

## Cross-references

- [Energy service and conversion loss](energy-service.md)
- [Storage power, usable energy and discharge duration](storage-discharge-duration.md)
- [Travel time reliability and planning time](travel-time-reliability.md)
- [Electric vehicle sound and deliberate warning tones](electric-vehicle-sound.md)

## Sources and provenance

- [EPA, electric vehicle range testing](https://www.epa.gov/greenvehicles/fuel-economy-and-ev-range-testing) · www.epa.gov
- [EPA, electric vehicle label](https://www.epa.gov/fueleconomy/text-version-electric-vehicle-label) · www.epa.gov

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
