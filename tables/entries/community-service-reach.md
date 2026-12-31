# Service expansion and community reach

Status: candidate anchor entry

## Orientation

Reach after an expansion compares the people who could meet the service conditions before and after the change. A new location may overlap an existing catchment. A schedule change may extend feasible access without adding a site.

**Which residents gained a reachable service opportunity after the expansion?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `intended-community` | For whom is the change meant to work? | residents named by the expansion objective |
| `prior-reach` | Who already had a feasible opportunity? | people able to use the earlier arrangement |
| `route-schedule-fit` | Which journeys fit the service window? | travel, opening hours and return journey |
| `incremental-reach` | Who gained an opportunity through the change? | people newly able to meet the conditions |
| `reach-verification` | What shows that the modeled change works in practice? | evidence from the affected group |

## Root factorization

```text
community-service-reach
  := residents named by the expansion objective
   x people able to use the earlier arrangement
   x travel, opening hours and return journey
   x people newly able to meet the conditions
   x evidence from the affected group
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| A larger network and greater reach | additional service locations | Compare feasible journeys for the target residents on both sides of the expansion, removing overlaps. |

## Dependencies and stopping boundary

Effective access tests one opportunity. Incremental reach compares the sets of people served under two arrangements and identifies the newly covered group.

## Selection procedure

**Worked example** · A second center opens beside the first. Both close before the only bus from an outlying village arrives.

The site count doubles. The new center creates no feasible bus journey from that village under this schedule.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Service expansion map | Mark routes, hours and the population newly able to complete a visit. |

## Failure signs

Every person in a new catchment is credited as newly reached despite prior access.

## Cross-references

- [Accessibility and effective access](effective-access.md)
- [Spatial accessibility and catchment](spatial-catchment.md)
- [Contact coverage and effective service coverage](service-coverage.md)

## Sources and provenance

- [AccessMod: geographic access to health care](https://www.who.int/tools/accessmod-geographic-access-to-health-care) · www.who.int
- [NHS England » Healthcare Inequalities Improvement Planning Matrix](https://www.england.nhs.uk/about/equality/equality-hub/national-healthcare-inequalities-improvement-programme/contacts-and-resources/healthcare-inequalities-improvement-planning-matrix/) · www.england.nhs.uk
- [Strategy 6F: On-Demand Advice, Diagnosis, and Treatment for Minor Health Conditions — Agency for Healthcare Research and Quality](https://www.ahrq.gov/cahps/quality-improvement/improvement-guide/6-strategies-for-improving/access/strategy6f-ondemand.html) · www.ahrq.gov

The example is synthetic. The choice of distinctions and their application are editorial.
