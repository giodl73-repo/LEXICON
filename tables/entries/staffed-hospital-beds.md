# Installed, staffed and available hospital beds

Status: candidate anchor entry

## Orientation

An installed bed is a physical place. A capacity return can restrict that count to beds staffed and equipped for a defined service. The number open to an additional arrival also depends on current occupancy and temporary restrictions.

**How many hospital beds could receive a patient at this time?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `installed-bed-inventory` | How many beds are installed? | physical beds in place |
| `staffed-bed-capacity` | Which places can the staffed service operate? | beds supported by the current roster and equipment |
| `bed-service-category` | For which service can this place be counted? | type of service a bed supports |
| `temporary-bed-closure` | Which beds are currently out of use? | place removed from operation for a period |
| `vacant-operational-bed` | How many additional arrivals fit the defined category? | unoccupied place available under the local rule |

## Root factorization

```text
staffed-hospital-beds
  := physical beds in place
   x beds supported by the current roster and equipment
   x type of service a bed supports
   x place removed from operation for a period
   x unoccupied place available under the local rule
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| An empty bed and an available place | an unoccupied physical space | Check operating status, service category and temporary closures before counting capacity. |

## Dependencies and stopping boundary

Operational capacity is general. A hospital return must also distinguish installed, staffed, occupied and temporarily closed places at a common census time.

## Selection procedure

**Worked example** · A ward has 24 installed places. Twenty are staffed this shift and eighteen of those are occupied. No further restrictions apply in the exercise.

Two staffed places are vacant. Six physical places are empty. Use the figure matching the question.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Bed board | Record the service category and timestamp beside each operational count. |

## Failure signs

Every empty frame in the building is described as immediately available.

## Cross-references

- [Operational Resource, Capacity, Demand, and Allocation](operational-resource-capacity-demand.md)
- [Infrastructure service and asset condition](infrastructure-service.md)
- [Bed occupancy and available bed-days](hospital-bed-occupancy.md)

## Sources and provenance

- [Bed, health facility - Health, United States](https://www.cdc.gov/nchs/hus/sources-definitions/bed-health-facility.htm) · www.cdc.gov
- [CDC, hospital bed capacity reporting definitions](https://www.cdc.gov/nhsn/bed-capacity/Connectivity-Initiative_Hospital-Bed-Capacity-Project-Instruction-Book.pdf#page=13) · www.cdc.gov
- [Statistics » Bed Availability and Occupancy](https://www.england.nhs.uk/statistics/statistical-work-areas/bed-availability-and-occupancy/) · www.england.nhs.uk

The example is synthetic. The choice of distinctions and their application are editorial.
