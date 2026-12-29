# Electricity charges for demand, energy and time

Status: candidate anchor entry

## Orientation

A tariff can combine a fixed charge, a charge for energy in each time band and a charge based on measured demand. Moving consumption between periods can change a bill even when total energy stays fixed. Which elements apply depends on the schedule.

**Why can the bill change when total electricity use stays the same?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `fixed-service-charge` | What is owed before applying usage terms? | amount independent of usage within the billing rule |
| `energy-charge` | Which consumption is priced in each band? | price applied to kilowatt-hours |
| `demand-charge` | Which measured maximum or other demand value enters? | price applied to the defined billing demand |
| `time-of-use-band` | Which rate applied when the energy was used? | calendar and clock defining the price period |
| `bill-comparison` | How much of the difference comes from use rather than a rate change? | usage priced under a common tariff |

## Root factorization

```text
electricity-tariff
  := amount independent of usage within the billing rule
   x price applied to kilowatt-hours
   x price applied to the defined billing demand
   x calendar and clock defining the price period
   x usage priced under a common tariff
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Lower energy consumption and a lower charge | a reduction on a utility statement | Hold the tariff fixed and separate time bands, demand and energy quantities. |

## Dependencies and stopping boundary

Price relates money to a unit. A tariff specifies multiple units, billing periods and rules for combining them. The example amounts describe a fictional schedule.

## Selection procedure

**Worked example** · Two fictional months each use 100 kilowatt-hours at two credits per unit. The demand charge is three credits per peak kilowatt. The peaks are ten and six.

Energy costs 200 credits each. The demand charges differ by twelve credits. Fixed charges cancel if identical.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Monthly bill | Reprice both profiles under one schedule before attributing a cost change. |

## Failure signs

A lower bill is treated as direct evidence of fewer kilowatt-hours.

## Cross-references

- [Cost, Price, Value, Utility, and Return](cost-price-value-return.md)
- [Incentive, Alignment, Externality, Moral Hazard, and Adverse Selection](incentive-alignment-externality-moral-hazard-adverse-selection.md)
- [Coincident and separate demand peaks](coincident-peak.md)

## Sources and provenance

- [US Department of Energy, understanding electricity bills](https://betterbuildingssolutioncenter.energy.gov/sites/default/files/attachments/BP%20Understanding%20your%20Utility%20Bill%20-%20Electricity_FINAL.pdf#page=12) · betterbuildingssolutioncenter.energy.gov
- [Evaluating Your Utility Rate Options — Department of Energy](https://www.energy.gov/cmei/femp/evaluating-your-utility-rate-options) · www.energy.gov

The example is synthetic. The choice of distinctions and their application are editorial.
