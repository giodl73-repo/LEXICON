# Coincident and separate demand peaks

Status: candidate anchor entry

## Orientation

A coincident peak is the maximum of the combined load over common measurement intervals. Summing separate maxima assumes they occur together. The difference depends on the alignment of the records and the interval used to measure demand.

**Which loads actually peak together?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `individual-maximum` | When does each load peak? | highest interval demand for each load |
| `common-demand-interval` | Which readings can be added directly? | shared time bins and averaging convention |
| `simultaneous-demand` | What is the combined call at this time? | total load in one aligned interval |
| `coincident-peak-demand` | Which interval sets the combined peak? | maximum of the aligned sums |
| `noncoincident-peak-sum` | How large is the sum if every maximum is combined? | sum of the separate maximum demands |

## Root factorization

```text
coincident-peak
  := highest interval demand for each load
   x shared time bins and averaging convention
   x total load in one aligned interval
   x maximum of the aligned sums
   x sum of the separate maximum demands
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| The peak of a sum and a sum of peaks | maximum demand values | Add loads within each interval before taking the maximum and compare the result with separately selected peaks. |

## Dependencies and stopping boundary

Demand expresses a call on resources. Coincidence adds the timing relationship among those calls and can change the required shared capacity.

## Selection procedure

**Worked example** · One room draws 8 then 2 kilowatts while another draws 3 then 7 over the same two intervals.

The combined loads are 11 and 9. The coincident peak is 11 while the sum of separate maxima is 15.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Load report | Keep the aligned load traces alongside the individual peaks. |

## Failure signs

A monthly maximum from each tenant is summed and labeled the measured building peak.

## Cross-references

- [Operational Resource, Capacity, Demand, and Allocation](operational-resource-capacity-demand.md)
- [Electrical Quantity](electrical-quantity.md)
- [Reserve power and overlapping commitments](shared-power-reserve.md)

## Sources and provenance

- [US Department of Energy, peak demand and time-differentiated savings](https://www.energy.gov/sites/default/files/2013/05/f0/53827-10.pdf#page=7) · www.energy.gov
- [EIA, noncoincident demand and other electricity terms](https://www.eia.gov/tools/glossary/?id=N) · www.eia.gov
- [EIA, electricity glossary](https://www.eia.gov/tools/glossary/?id=electricity) · www.eia.gov

The example is synthetic. The choice of distinctions and their application are editorial.
