# Bed occupancy and available bed-days

Status: candidate anchor entry

## Orientation

A bed occupancy ratio divides occupied bed-days by available bed-days under a common census convention. Temporary closures change the denominator. Midnight occupancy and use of a day facility can be counted on different bases.

**What fraction of available bed-days was occupied during the period?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `bed-census-convention` | At what point does a bed count as occupied? | time or usage rule applied to each day |
| `available-bed-days` | How many bed-days were available across the period? | sum of eligible places over counted days |
| `occupied-bed-days` | How many bed-days were occupied under that rule? | sum of occupied places at each census |
| `period-occupancy-ratio` | What fraction of the period capacity was used? | occupied bed-days over available bed-days |
| `capacity-weighting` | How much weight does each daily percentage receive? | relative contribution of days or units with different capacity |

## Root factorization

```text
hospital-bed-occupancy
  := time or usage rule applied to each day
   x sum of eligible places over counted days
   x sum of occupied places at each census
   x occupied bed-days over available bed-days
   x relative contribution of days or units with different capacity
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| An average of daily percentages and a pooled occupancy rate | the same sequence of daily returns | Sum occupied and available bed-days separately before dividing if daily capacity differs. |

## Dependencies and stopping boundary

Utilization describes use relative to capacity. The bed-day account specifies how changing capacity and census timing enter both terms.

## Selection procedure

**Worked example** · A ward uses all ten places Monday and ten of twenty Tuesday.

Pooled occupancy is twenty of thirty, about 67 percent. The unweighted mean of 100 and 50 percent is 75 percent.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Ward utilization chart | Display occupied and available counts along with daily percentages. |

## Failure signs

An annual occupancy denominator assumes every installed place was open every day.

## Cross-references

- [Operational Resource, Capacity, Demand, and Allocation](operational-resource-capacity-demand.md)
- [Instant, Duration, Interval, Deadline, and Schedule](temporal-organization.md)
- [Installed, staffed and available hospital beds](staffed-hospital-beds.md)

## Sources and provenance

- [NHS England, bed availability and occupancy data](https://www.england.nhs.uk/statistics/statistical-work-areas/bed-availability-and-occupancy/bed-availability-and-occupancy-kh03/) · www.england.nhs.uk
- [NHS England, guidance for bed availability and occupancy](https://www.england.nhs.uk/wp-content/uploads/sites/2/2020/06/KH03-Guidance-June-2020-FINAL.pdf#page=5) · www.england.nhs.uk

The example is synthetic. The choice of distinctions and their application are editorial.
