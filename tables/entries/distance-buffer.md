# Distance buffers and the shape of nearby space

Status: candidate anchor entry

## Orientation

A buffer collects locations within a specified distance of a point, line or area. A buffer around an entire polygon can include its interior. A strip around just its boundary asks a different question. Distance on a plane can also differ from surface distance.

**Which features fall within a fixed distance of a boundary?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `buffer-source` | What geometry does distance start from? | feature or boundary under study |
| `buffer-metric` | How does the map measure separation? | plane or surface distance rule |
| `buffer-radius` | What limit defines membership? | distance and unit used |
| `buffer-side` | Which side of the source counts? | interior, exterior or both |
| `buffer-exclusion` | Which areas are removed from the result? | clipping or masking conditions |

## Root factorization

```text
distance-buffer
  := feature or boundary under study
   x plane or surface distance rule
   x distance and unit used
   x interior, exterior or both
   x clipping or masking conditions
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Buffer and travel zone | both select nearby locations | Check whether separation is geometric or follows allowed links. |

## Dependencies and stopping boundary

A catchment can depend on actual users. A geometric buffer describes distance only. It cannot establish that people cross a river.

## Selection procedure

**Worked example** · A tree sits 400 m inside a park. The project seeks trees within 50 m of its fence.

Buffer the fence line on both sides. A buffer around the whole park would include the tree for another reason.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Vicinity map | Separate the source feature from its perimeter before computing nearness. |

## Failure signs

Every point inside a large park is labeled near its fence.

## Cross-references

- [Spatial accessibility and catchment](spatial-catchment.md)
- [Location, Region, Containment, Proximity, Route, and Network](spatial-operating-context.md)
- [Geometric Object, Point, Curve, Path, Length, Shape, Angle, Coordinate System, Reference Frame, and Unit Circle](geometric-reference-structure.md)
- [Network junctions and apparent crossings](network-junction.md)

## Sources and provenance

- [Vector spatial analysis and buffers, QGIS](https://docs.qgis.org/3.44/en/docs/gentle_gis_introduction/vector_spatial_analysis_buffers.html) · docs.qgis.org
- [How buffers work, Esri](https://pro.arcgis.com/en/pro-app/3.5/tool-reference/analysis/how-buffer-analysis-works.htm) · pro.arcgis.com
- [Geodesic and planar distance, Esri](https://pro.arcgis.com/en/pro-app/2.8/tool-reference/spatial-analyst/geodesic-versus-planar-distance.htm) · pro.arcgis.com

The example is synthetic. The choice of distinctions and their application are editorial.
