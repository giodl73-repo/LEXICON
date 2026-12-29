# Territorial boundary and boundary change

Status: candidate anchor entry

## Orientation

A territorial comparison depends on the boundary in force at each date and the authority or statistical convention used. Changes in the area covered can alter a total even when local conditions remain stable.

**Which authority and date define a territory?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `territorial-extent` | Which area is included at the time of the observation? | boundary geometry and reference date |
| `boundary-authority` | Who defines or uses this boundary? | issuer and recognition context |
| `boundary-revision` | Which pieces changed membership? | added, removed or reassigned area |
| `geographic-correspondence` | How do old reporting units map to new ones? | overlap and allocation rule |
| `constant-geography` | What change remains within a common spatial boundary? | fixed footprint and comparable estimates |

## Root factorization

```text
territorial-change
  := boundary geometry and reference date
   x issuer and recognition context
   x added, removed or reassigned area
   x overlap and allocation rule
   x fixed footprint and comparable estimates
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Population growth and annexation | rise in a reported total | Compare the same footprint in both periods and account separately for transferred areas. |

## Dependencies and stopping boundary

Regions and governments supply spatial and institutional context. This inquiry handles versioned geographic membership and comparability under a stated boundary convention.

## Selection procedure

**Worked example** · A town rises from 8,000 to 9,200 residents in one year. A district of 1,000 people joins during the interval. Earlier small-area records can establish a comparable starting footprint.

Check residents on both dates in the transferred district before allocating the difference. Area fractions alone may misstate where people live.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Administrative totals | Separate a boundary effect from change inside a fixed footprint. |

## Failure signs

A stable place name is assumed to imply stable territory.

## Cross-references

- [Location, Region, Containment, Proximity, Route, and Network](spatial-operating-context.md)
- [State, Government, Polity, Administration, and Public Authority](state-government-polity-administration-public-authority.md)

## Sources and provenance

- [US Census Bureau, comparing decennial redistricting data](https://www.census.gov/data/what-is-data-census-gov/guidance-for-data-users/frequently-asked-questions/how-can-i-compare-census-data-from-2020-to-2010-on-data-census-gov.html) · census.gov
- [US Census Bureau, geographic boundaries and vintages](https://www.census.gov/content/dam/Census/library/publications/2020/acs/acs_geography_handbook_2020_ch02.pdf#page=1) · census.gov

The example is synthetic. The comparison is an editorial application of the cited material.
