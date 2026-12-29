# Migration intervals and moves between observations

Status: candidate anchor entry

## Orientation

A fixed-interval comparison observes usual residence at two dates. The same endpoint can hide departures and returns during the interval. A question about the most recent move or an address history can produce a different count.

**How can someone move twice and appear unchanged in a census comparison?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `resident-unit` | Who supplies the two addresses? | person covered at both endpoints |
| `residence-window` | When were those addresses observed? | start and end of the comparison |
| `residence-definition` | Which address qualifies at each date? | rule for usual residence |
| `intermediate-move` | What happened between observations? | move outside the endpoint comparison |
| `return-to-origin` | Did the person come back to the area? | return concealed by equal codes |

## Root factorization

```text
migration-interval
  := person covered at both endpoints
   x start and end of the comparison
   x rule for usual residence
   x move outside the endpoint comparison
   x return concealed by equal codes
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Endpoint change and move history | both concern residential movement | Check whether the instrument observes places at two dates or records each event. |

## Dependencies and stopping boundary

Circular mobility can describe a repeated pattern. Two equal endpoints cannot reveal such a pattern or establish immobility. A household and a person can change differently.

## Selection procedure

**Worked example** · A student lives in West in January, rents in East in June and returns to West in December.

The January to December comparison gives the same area. The diary contains two changes.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Residence question | Show which movements an endpoint survey cannot see. |

## Failure signs

Everyone on the diagonal is labeled someone who never moved.

## Cross-references

- [Migration, displacement, and mobility](mobility-displacement.md)
- [Instant, Duration, Interval, Deadline, and Schedule](temporal-organization.md)
- [Household and dwelling](household-dwelling.md)
- [Origin-destination matrices and the direction of movement](migration-matrix.md)

## Sources and provenance

- [Measuring migration in a census, US Census Bureau](https://www.census.gov/content/dam/Census/library/working-papers/2019/demo/measuring-migration.pdf#page=1) · www.census.gov
- [Population and housing census recommendations, United Nations](https://unstats.un.org/unsd/demographic/meetings/egm/censusegm06/docs/P%26R.2.pdf#page=97) · unstats.un.org
- [Census 2021 origin-destination user guide, ONS](https://www.ons.gov.uk/peoplepopulationandcommunity/populationandmigration/populationestimates/methodologies/userguidetocensus2021origindestinationdataenglandandwales) · www.ons.gov.uk

The example is synthetic. The choice of distinctions and their application are editorial.
