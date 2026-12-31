# Hillshade and simulated illumination

Status: candidate anchor entry

## Orientation

A hillshade assigns brightness from modeled terrain and an assumed light direction. A change of illumination can reverse an apparent pattern of relief while every elevation stays fixed. Cast shadows and local surface shading can use different settings.

**Why does the same valley look like a ridge on another image?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `terrain-input` | Which elevation surface is shaded? | source terrain grid |
| `illumination-azimuth` | From which horizontal direction does the model light the scene? | bearing of the simulated light |
| `illumination-altitude` | How high is the source above the horizon? | assumed light elevation |
| `shading-value` | What does a bright cell indicate? | computed illumination response |
| `relief-inversion` | Could the eye reverse the terrain reading? | apparent shape under changed lighting |

## Root factorization

```text
hillshade
  := source terrain grid
   x bearing of the simulated light
   x assumed light elevation
   x computed illumination response
   x apparent shape under changed lighting
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Brightness and elevation | a raster varies across the slope | Compare the values with an independent height profile. |

## Dependencies and stopping boundary

A color composite can encode several variables. Hillshade brightness depends on illumination and local orientation. Brightness alone cannot give a summit height.

## Selection procedure

**Worked example** · Two hillshades of one valley have opposite bright walls. Their elevation profiles coincide.

Compare the simulated azimuths before redrawing the drainage divide.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Shaded relief image | Separate changes of lighting from changes of terrain. |

## Failure signs

The brightest pixel is labeled the highest point.

## Cross-references

- [Raster grids and resampling](raster-resampling.md)
- [False-color composite and channel assignment](false-color-composite.md)
- [Visual composition and viewpoint](visual-viewpoint.md)
- [Contour intervals and elevation change](contour-interval.md)

## Sources and provenance

- [How hillshade works, Esri](https://pro.arcgis.com/en/pro-app/3.4/tool-reference/spatial-analyst/how-hillshade-works.htm) · pro.arcgis.com
- [Shaded relief, Esri](https://pro.arcgis.com/en/pro-app/2.6/help/data/imagery/shaded-relief-function.htm) · pro.arcgis.com

The example is synthetic. The choice of distinctions and their application are editorial.
