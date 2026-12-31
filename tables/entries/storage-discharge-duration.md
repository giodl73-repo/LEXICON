# Storage power, usable energy and discharge duration

Status: candidate anchor entry

## Orientation

Power capacity limits the delivery rate. Usable energy at the chosen output boundary limits the amount delivered. At a constant feasible rate, usable output energy divided by output power gives a duration under the stated conditions.

**How long can a store sustain the specified output?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `storage-discharge-rating` | What delivery rate can the store sustain? | maximum supported discharge power |
| `usable-stored-energy` | How much of the stored energy can reach the load? | energy accessible within the specified operating range |
| `initial-charge-state` | How much of the accessible store is initially present? | energy available at the start of the interval |
| `discharge-duration` | How long does the usable budget support that rate? | time supported at a stated constant output |
| `duration-assumption` | Under which conditions does the duration estimate hold? | delivery losses and other limiting conditions |

## Root factorization

```text
storage-discharge-duration
  := maximum supported discharge power
   x energy accessible within the specified operating range
   x energy available at the start of the interval
   x time supported at a stated constant output
   x delivery losses and other limiting conditions
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| A large energy store and a high power rating | capacity listed for one storage device | Inspect both the rate ceiling and the energy available at the delivery boundary. |

## Dependencies and stopping boundary

Electrical power and energy define the quantities. Storage duration adds initial charge, usable range and a specified output profile. A varying load needs an energy account over time.

## Selection procedure

**Worked example** · A store can supply up to 20 kilowatts and has 30 kilowatt-hours usable at the outlet.

It could sustain 15 kilowatts for two hours under the stated assumptions. A demand of 25 kilowatts exceeds its rate limit.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Storage data sheet | State usable output energy and the power at which duration is quoted. |

## Failure signs

A kilowatt-hour rating is copied into a kilowatt capacity column.

## Cross-references

- [Electrical Quantity](electrical-quantity.md)
- [Energy service and conversion loss](energy-service.md)
- [Round-trip efficiency of energy storage](storage-round-trip-efficiency.md)

## Sources and provenance

- [Battery Storage in the United States: An Update on Market Trends](https://www.eia.gov/analysis/studies/electricity/batterystorage/pdf/battery_storage_2021.pdf#page=39) · www.eia.gov
- [EIA, how battery use affects storage duration](https://www.eia.gov/TodayinEnergy/detail.php?id=51798) · www.eia.gov
- [US Department of Energy, evaluating battery storage performance](https://www.energy.gov/sites/default/files/2024-01/bess-evaluation-method.pdf#page=15) · www.energy.gov

The example is synthetic. The choice of distinctions and their application are editorial.
