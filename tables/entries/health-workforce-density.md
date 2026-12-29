# Health workforce headcount and full-time equivalents

Status: candidate anchor entry

## Orientation

A workforce headcount counts people. Full-time equivalents sum credited hours relative to a stated full-time schedule. A ratio for a place also depends on where that time is credited and how the population is defined.

**How much provider time serves the population in a workforce ratio?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `provider-headcount` | How many people are represented? | distinct professionals in scope |
| `credited-service-hours` | Which work time belongs in this account? | hours allocated to the specified activity |
| `full-time-equivalent` | How many full-time schedules do those hours represent? | credited hours per standard workload |
| `workforce-allocation` | Where is a shared provider's time credited? | distribution of time across service areas |
| `workforce-density` | How much workforce is assigned per resident group? | provider units relative to a resident population |

## Root factorization

```text
health-workforce-density
  := distinct professionals in scope
   x hours allocated to the specified activity
   x credited hours per standard workload
   x distribution of time across service areas
   x provider units relative to a resident population
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| More providers and more provider time | a larger roster | Sum hours on a common schedule and allocate shared appointments to the areas served. |

## Dependencies and stopping boundary

Capacity describes potential service. A workforce density measures a particular labor input per population and leaves appointment availability and demand open.

## Selection procedure

**Worked example** · Four professionals each devote ten hours per week to a district. The local reporting convention uses forty hours per full-time equivalent.

Count four people and one full-time equivalent. Use the latter for a time-based comparison with the next district.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Workforce map | Print the workload convention and geographic allocation beside each ratio. |

## Failure signs

A person working in two districts is credited full time to each district.

## Cross-references

- [Operational Resource, Capacity, Demand, and Allocation](operational-resource-capacity-demand.md)
- [Spatial accessibility and catchment](spatial-catchment.md)
- [Service expansion and community reach](community-service-reach.md)

## Sources and provenance

- [HRSA, health workforce supply modeling](https://bhw.hrsa.gov/data-research/projecting-health-workforce-supply-demand/technical-documentation/modeling-supply-health) · bhw.hrsa.gov
- [HRSA, shortage designation manual](https://programportal.hrsa.gov/docs/pco/Manual-for-Policies-and-Procedures.pdf#page=15) · programportal.hrsa.gov

The example is synthetic. The choice of distinctions and their application are editorial.
