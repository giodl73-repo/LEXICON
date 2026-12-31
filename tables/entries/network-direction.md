# Directional travel costs and the return journey

Status: candidate anchor entry

## Orientation

A directed network can assign different costs or permissions to opposite movements on the same link. Even if the endpoints are exchanged, the least costly return path may differ. A time-dependent schedule adds another condition.

**Can the outward journey time be used for the way back?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `trip-direction` | Which endpoint is the origin? | ordered pair of stops |
| `reverse-permission` | Can a link be traversed backward? | direction-specific access |
| `directional-cost` | What does each direction cost? | time or other weight by direction |
| `return-alternative` | Which other path can serve the return? | route after reversing the query |
| `departure-condition` | What schedule applies at the start? | time of evaluation |

## Root factorization

```text
network-direction
  := ordered pair of stops
   x direction-specific access
   x time or other weight by direction
   x route after reversing the query
   x time of evaluation
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Return trip and reversed line | both exchange endpoints | Recompute permitted movements and weights in the return direction. |

## Dependencies and stopping boundary

Travel time reliability studies variation across trips. A directional difference can exist even on a perfectly repeatable network.

## Selection procedure

**Worked example** · A direct link costs six minutes outward and is closed in reverse. A parallel link takes nine minutes back.

Use the nine-minute path to describe the return under this model.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Round-trip estimate | Expose the assumption behind doubling a single travel time. |

## Failure signs

Two nearby stops are assigned symmetric costs by default.

## Cross-references

- [Spatial accessibility and catchment](spatial-catchment.md)
- [Travel time reliability and planning time](travel-time-reliability.md)
- [Location, Region, Containment, Proximity, Route, and Network](spatial-operating-context.md)
- [Network junctions and apparent crossings](network-junction.md)

## Sources and provenance

- [Service area direction, Esri](https://pro.arcgis.com/en/pro-app/3.6/tool-reference/network-analyst/make-service-area-analysis-layer.htm) · pro.arcgis.com
- [Network analysis, QGIS](https://docs.qgis.org/3.44/en/docs/user_manual/processing_algs/qgis/networkanalysis.html) · docs.qgis.org
- [Network analysis lesson, QGIS](https://docs.qgis.org/testing/en/docs/training_manual/vector_analysis/network_analysis.html) · docs.qgis.org

The example is synthetic. The choice of distinctions and their application are editorial.
