# Origin-destination matrices and the direction of movement

Status: candidate anchor entry

## Orientation

An origin-destination table pairs an earlier place with a later place for a defined unit. Rows can represent either endpoint. Reversing the direction can turn an arrival count into a departure count. A diagonal can include movement within one area.

**Which cell counts movement from here to there?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `flow-unit` | What does one counted item represent? | person or recorded move |
| `origin-axis` | Where does the earlier place appear? | axis and code for origin |
| `destination-axis` | Which axis gives the later location? | axis and code for destination |
| `matrix-diagonal` | What happens when both codes agree? | within-area or same-area category |
| `net-interchange` | How do the opposing cells compare? | directional difference between two areas |

## Root factorization

```text
migration-matrix
  := person or recorded move
   x axis and code for origin
   x axis and code for destination
   x within-area or same-area category
   x directional difference between two areas
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Directional flow and net exchange | they involve the same pair of places | Keep the two directional cells before subtracting either. |

## Dependencies and stopping boundary

A stock is measured at a time. These paired locations describe a transition for the observed population. A change in stock can have many other components.

## Selection procedure

**Worked example** · The north-to-south cell holds 45 people and the reverse cell holds 30.

Report 75 people in these two cells and a balance of 15 toward the south. The number of journeys may differ.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Migration total | Read the axis direction and retain both gross flows. |

## Failure signs

The net gain is treated as the entire number arriving.

## Cross-references

- [Migration, displacement, and mobility](mobility-displacement.md)
- [Stock, Flow, Accumulation, Balance, and Conservation](stock-flow-balance.md)
- [Metadata assertion and description granularity](metadata-scope.md)
- [Migration intervals and moves between observations](migration-interval.md)

## Sources and provenance

- [Metro-to-metro migration flows, US Census Bureau](https://www.census.gov/topics/population/migration/guidance/metro-to-metro-migration-flows.html) · www.census.gov
- [American Community Survey migration flows, US Census Bureau](https://www.census.gov/data/developers/data-sets/acs-migration-flows.2022.html) · www.census.gov
- [Census 2021 origin-destination user guide, ONS](https://www.ons.gov.uk/peoplepopulationandcommunity/populationandmigration/populationestimates/methodologies/userguidetocensus2021origindestinationdataenglandandwales) · www.ons.gov.uk

The example is synthetic. The choice of distinctions and their application are editorial.
