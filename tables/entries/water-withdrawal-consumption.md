# Water withdrawal, return and consumption

Status: candidate anchor entry

## Orientation

Withdrawal removes water from a source for use. Part may return after use, and part may be consumed through evaporation or incorporation into products. Storage changes and transfers can make a simple withdrawal-minus-return estimate misleading.

**How much withdrawn water did not return to the defined system?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `water-withdrawal` | How much was taken into use? | water removed from the source |
| `water-return` | How much returned within the accounting scope? | water reentering the defined system |
| `consumptive-water-use` | Which portion was consumed under the study definition? | withdrawn water unavailable for immediate return through use |
| `water-storage-change` | How much remains in storage at the close? | difference in water held over the period |
| `water-transfer-adjustment` | Which imports or exports affect this account? | movement beyond the chosen boundary |

## Root factorization

```text
water-withdrawal-consumption
  := water removed from the source
   x water reentering the defined system
   x withdrawn water unavailable for immediate return through use
   x difference in water held over the period
   x movement beyond the chosen boundary
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Less withdrawal and less consumption | a smaller intake total | Check return flows and changes in storage before interpreting the difference as consumption saved. |

## Dependencies and stopping boundary

Resource consumption identifies what is used up. A water account also specifies where and when returns are credited. A change in timing can alter an apparent residual.

## Selection procedure

**Worked example** · An account withdraws 100 units, returns 60 and adds ten to storage. There are no exports or other flows in the exercise.

Thirty units remain for consumptive use under the stated balance. A simple subtraction of returns would give forty.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Water use statement | Show the fate of withdrawn water alongside the intake. |

## Failure signs

A full tank at period end is counted as evaporated water.

## Cross-references

- [Stock, Flow, Accumulation, Balance, and Conservation](stock-flow-balance.md)
- [Operational Resource, Capacity, Demand, and Allocation](operational-resource-capacity-demand.md)
- [Interbasin transfers and service territories](interbasin-water-transfer.md)

## Sources and provenance

- [USGS, concepts and methods for determining water use](https://pubs.usgs.gov/chapter11/chapter11B.html) · pubs.usgs.gov
- [USGS, estimating consumptive use by mass balance](https://pubs.usgs.gov/sir/2014/5176/pdf/sir2014-5176.pdf#page=12) · pubs.usgs.gov

The example is synthetic. The choice of distinctions and their application are editorial.
