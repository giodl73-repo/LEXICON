# Historical itineraries and the gaps between stops

Status: candidate anchor entry

## Orientation

An itinerary records places in a sequence or describes a proposed route. Several paths can connect the same stops. A historical reconstruction needs evidence for use of the particular path in the period under study.

**Does a list of stops establish the road actually taken?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `journey-status` | Is the list a plan or a completed trip? | status of the itinerary |
| `stage-endpoints` | Which stops bound this leg? | identified departure and arrival |
| `stage-sequence` | Which stop comes next in this source? | order in the account |
| `route-witness` | What locates the traveler between stops? | evidence for the intervening way |
| `alternative-path` | Which other paths were available? | rival route under period conditions |

## Root factorization

```text
historical-itinerary
  := status of the itinerary
   x identified departure and arrival
   x order in the account
   x evidence for the intervening way
   x rival route under period conditions
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Stop sequence and traveled alignment | both connect the same places | Find a dated intermediate trace on one candidate path. |

## Dependencies and stopping boundary

A historical map can show a road in existence. An itinerary may omit a detour. Existence of a route leaves actual use open.

## Selection procedure

**Worked example** · A tax roll places a merchant in two towns on successive days. A ridge road and a ferry connected them.

Keep both candidates unless journey times or an intermediate record rule one out.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Route map | Distinguish known stops from a conjectural connecting line. |

## Failure signs

A modern shortest path fills every undocumented leg.

## Cross-references

- [Historical map and cartographic source](historical-map.md)
- [Place name and historical toponymy](historical-toponymy.md)
- [Historical reconstruction and conjecture](historical-reconstruction.md)
- [Travel accounts and reported encounters](travel-testimony.md)

## Sources and provenance

- [Visualization, mapping and the history of mobility](https://jtorgerson.faculty.wesleyan.edu/files/2024/04/2023-Torgerson-et-al-Visualization-Mapping-History-of-Mobility.pdf#page=16) · jtorgerson.faculty.wesleyan.edu
- [Analysis of toponyms in a Marco Polo manuscript](https://www.journals.uchicago.edu/doi/10.1086/694170) · www.journals.uchicago.edu

The example is synthetic. The choice of distinctions and their application are editorial.
