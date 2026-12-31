# Boundary crossings and recorded passages

Status: candidate anchor entry

## Orientation

A crossing carries a traveler or route from one side of a defined boundary to the other. A point on the line can represent a touch, stop or transfer. Counts of passages, trips and distinct travelers can diverge.

**Did the journey cross a boundary or merely approach the line?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `crossing-boundary` | Which line applied when the journey took place? | boundary at the relevant date |
| `approach-side` | Where did the traveler come from? | side before contact |
| `departure-side` | Where did the traveler emerge? | side after contact |
| `crossing-event` | What connects the two locations? | movement across the line |
| `passage-count` | How are returns treated? | rule for repeated crossings |

## Root factorization

```text
boundary-crossing
  := boundary at the relevant date
   x side before contact
   x side after contact
   x movement across the line
   x rule for repeated crossings
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Contact and crossing | a path intersects a line | Compare sides immediately before and after the intersection. |

## Dependencies and stopping boundary

Residential mobility requires a separate account of home. A same-day crossing need not signal migration. A station record may count approaches.

## Selection procedure

**Worked example** · A bus reaches a district line, turns around and returns to its departure terminal.

The track touches the boundary. Check for a segment on the other side before recording a crossing.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Point count | Recover the direction and multiplicity of passages. |

## Failure signs

Every arrival at a boundary marker is treated as entry into the next district.

## Cross-references

- [Migration, displacement, and mobility](mobility-displacement.md)
- [Territorial boundary and boundary change](territorial-change.md)
- [Location, Region, Containment, Proximity, Route, and Network](spatial-operating-context.md)
- [Geographic hierarchies and nested areas](geographic-hierarchy.md)

## Sources and provenance

- [Border Crossing and Entry Data, Bureau of Transportation Statistics](https://www.bts.gov/browse-statistical-products-and-data/statistical-products/border-crossingentry-data-faq) · www.bts.gov
- [Measuring international travel, United Nations](https://millenniumindicators.un.org/wiki/spaces/IRTSCG/pages/5310002/C.1.%2BPhase%2Bone%2Bmeasuring%2Bthe%2Btotal%2Bnumber%2Bof%2Binternational%2Btravellers%2Band%2Bvisitors) · millenniumindicators.un.org
- [Types of international borders, SIUE](https://www.siue.edu/GEOGRAPHY/ONLINE/Vogeler/) · www.siue.edu

The example is synthetic. The choice of distinctions and their application are editorial.
