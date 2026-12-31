# Network junctions and apparent crossings

Status: candidate anchor entry

## Orientation

A mapped crossing can represent a junction, an overpass or a drawing coincidence. A network model connects links through explicit nodes or rules. Even a common node may prohibit particular transfers.

**Does the crossing on a street map let a traveler change routes?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `junction-node` | Do the two links participate in one connection? | shared network node |
| `crossing-level` | Do the links occupy the same level? | grade relationship at the crossing |
| `movement-restriction` | Which changes of direction are excluded? | turn limits on the transfer |
| `network-mode` | Whose movement is represented? | mode allowed on the links |
| `junction-evidence` | Which record supports the modeled connection? | inventory or survey of the crossing |

## Root factorization

```text
network-junction
  := shared network node
   x grade relationship at the crossing
   x turn limits on the transfer
   x mode allowed on the links
   x inventory or survey of the crossing
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Intersection on paper and junction in a network | two lines meet in projection | Inspect shared nodes, level and permitted movements. |

## Dependencies and stopping boundary

A route needs a path through the graph. A model can contain an erroneous connection even when the linework is accurate.

## Selection procedure

**Worked example** · A footpath crosses a rail line on a bridge. A drawing marks both with a single dot.

Keep separate levels unless a documented link connects them. The dot alone cannot supply a transfer.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Street atlas | Distinguish a geometric crossing from a permitted change of route. |

## Failure signs

A routing diagram creates a shortcut between stacked roads.

## Cross-references

- [Location, Region, Containment, Proximity, Route, and Network](spatial-operating-context.md)
- [System Composition, Architecture, Capability, Interface, and Dependency](system-composition-dependency.md)
- [Spatial accessibility and catchment](spatial-catchment.md)
- [Directional travel costs and the return journey](network-direction.md)

## Sources and provenance

- [Connectivity, Esri](https://pro.arcgis.com/en/pro-app/3.4/help/analysis/networks/understanding-connectivity.htm) · pro.arcgis.com
- [Understanding connectivity, Esri](https://pro.arcgis.com/en/pro-app/2.6/help/analysis/networks/understanding-connectivity.htm) · pro.arcgis.com
- [Network analysis lesson, QGIS](https://docs.qgis.org/testing/en/docs/training_manual/vector_analysis/network_analysis.html) · docs.qgis.org

The example is synthetic. The choice of distinctions and their application are editorial.
