# Landscape connectivity and observed corridors

Status: candidate anchor entry

## Orientation

A structural connection describes the arrangement of landscape features. Functional connectivity concerns movement through that arrangement for a particular population. A modeled corridor predicts a route under assumptions about movement and resistance.

**Does the connection on the map carry animals between the two patches?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `landscape-patch` | Which two areas are being connected? | areas treated as origins and destinations |
| `structural-connection` | What continuous feature links the patches? | continuity of mapped features |
| `movement-resistance` | Which mapped features impede movement in the model? | cost assigned to crossing terrain |
| `candidate-corridor` | Where does the model place the connection? | predicted concentration of routes |
| `functional-connectivity` | Which journeys traverse the proposed link? | evidence of movement between patches |

## Root factorization

```text
wildlife-connectivity
  := areas treated as origins and destinations
   x continuity of mapped features
   x cost assigned to crossing terrain
   x predicted concentration of routes
   x evidence of movement between patches
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| A continuous green strip and a working corridor | a visible connection on a map | Trace journeys between endpoints and identify barriers within the strip. |

## Dependencies and stopping boundary

A functional region groups places by their ties. Corridor analysis asks where movement between particular places can occur and how the path is evidenced.

## Selection procedure

**Worked example** · Trees connect two woods on an aerial image, but a fence cuts across the shaded route. Tracks reach the fence from only one side.

Map the break and search existing observations for completed crossings before describing corridor use.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Landscape plan | Label modeled links separately from observed crossings. |

## Failure signs

A least-cost line is reported as an observed journey.

## Cross-references

- [Region and regionalization](regionalization.md)
- [Cartographic scale and generalization](map-generalization.md)
- [Seasonal migration and stopovers](animal-migration.md)

## Sources and provenance

- [Where will the cat cross the road? Comparing camera and GPS-based models for identifying wildlife corridors — U.S. Geological Survey](https://www.usgs.gov/publications/where-will-cat-cross-road-comparing-camera-and-gps-based-models-identifying-wildlife) · www.usgs.gov
- [A statistical framework for modelling migration corridors — U.S. Geological Survey](https://www.usgs.gov/publications/a-statistical-framework-modelling-migration-corridors) · www.usgs.gov

The example is synthetic. The choice of distinctions and their application are editorial.
