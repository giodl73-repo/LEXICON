# Geographic hierarchies and nested areas

Status: candidate anchor entry

## Orientation

A geographic hierarchy assigns a lower unit to a parent under a particular system and date. Some administrative or statistical areas cross boundaries in another system. A common label or shared code prefix may fail to establish nesting.

**Can district totals be added directly into a county table?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `geographic-system` | Which set of boundaries supplies the hierarchy? | named scheme and vintage |
| `parent-geography` | Which larger unit receives each part? | documented parent identifier |
| `nested-extent` | Does each lower unit fit wholly in one parent? | containment of full areas |
| `straddling-unit` | Which lower areas cross the other system? | units requiring a split |
| `geographic-rollup` | Can the quantity be aggregated without overlap? | conditions for summing the covered units |

## Root factorization

```text
geographic-hierarchy
  := named scheme and vintage
   x documented parent identifier
   x containment of full areas
   x units requiring a split
   x conditions for summing the covered units
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Nested and overlapping areas | two systems cover one region | Check the full boundary and parent relation before rolling totals up. |

## Dependencies and stopping boundary

A territorial change can alter the fit over time. Even a perfect partition needs an additive measure. Percentages need their own bases.

## Selection procedure

**Worked example** · A survey district lies partly in each of two counties. A table assigns it to the county containing its office.

Use smaller units or document an allocation before making a county total.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Boundary code list | Verify complete nesting before treating the codes as a hierarchy. |

## Failure signs

A district headquarters substitutes for the whole territory.

## Cross-references

- [Region and regionalization](regionalization.md)
- [Territorial boundary and boundary change](territorial-change.md)
- [Metadata assertion and description granularity](metadata-scope.md)
- [Boundary crossings and recorded passages](boundary-crossing.md)

## Sources and provenance

- [Handbook on geospatial infrastructure in support of census activities, UN](https://unstats.un.org/unsd/demographic/meetings/wshops/Jordan_21Nov10/Manuals/UN_Geospatial_Infrastructure.pdf#page=47) · unstats.un.org
- [Geographic concepts, US Census Bureau](https://www.census.gov/programs-surveys/acs/geography-acs/concepts-definitions.html) · www.census.gov
- [Geographic hierarchy diagram, US Census Bureau](https://www2.census.gov/geo/pdfs/reference/geodiagram.pdf#page=1) · www2.census.gov

The example is synthetic. The choice of distinctions and their application are editorial.
