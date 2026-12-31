# Spatial interpolation and station support

Status: candidate anchor entry

## Orientation

Spatial interpolation estimates values at unmeasured locations using relationships among observed points. A distance weighting rule gives a different account of influence from a fitted spatial covariance model. Sampling geometry affects both the predictions and their evaluation.

**What supports an estimated value between monitoring stations?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `sample-point-field` | Which points supply measurements? | locations and observed values |
| `prediction-neighborhood` | Which points can influence this estimate? | distance and neighbor selection |
| `distance-weight` | How does influence change with distance? | distance decay and weighting parameter |
| `spatial-covariance-model` | What pattern of spatial continuity is assumed? | dependence by separation and direction |
| `spatial-validation` | Which terrain and distances did the check actually test? | withheld locations and prediction errors |

## Root factorization

```text
spatial-interpolation
  := locations and observed values
   x distance and neighbor selection
   x distance decay and weighting parameter
   x dependence by separation and direction
   x withheld locations and prediction errors
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| A fine prediction grid and a dense station network | many mapped values | Count observed locations independently of the output cells and inspect nearby support at the prediction site. |

## Dependencies and stopping boundary

Map generalization controls display. Interpolation estimates a field between measurements. Predictions beyond the observed region and across abrupt barriers need separate scrutiny.

## Selection procedure

**Worked example** · Five stations lie in the valley and none on a ridge. A fine grid displays hundreds of predicted ridge temperatures.

Withhold stations in distinct terrain where possible. Mark the ridge as outside the tested settings when no such check exists.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Continuous surface map | Show where estimates rely on sparse or one-sided observations. |

## Failure signs

A smooth predicted field is mistaken for uniform measurement coverage.

## Cross-references

- [Cartographic scale and generalization](map-generalization.md)
- [Model, Representation, and Simulation](model-representation-simulation.md)
- [Raster grids and resampling](raster-resampling.md)

## Sources and provenance

- [How IDW works—ArcGIS Pro — Documentation](https://pro.arcgis.com/en/pro-app/3.5/tool-reference/3d-analyst/how-idw-works.htm) · pro.arcgis.com
- [How Kriging works—ArcGIS Pro — Documentation](https://pro.arcgis.com/en/pro-app/3.4/tool-reference/spatial-analyst/how-kriging-works.htm) · pro.arcgis.com
- [How inverse distance weighted interpolation works—ArcGIS Pro — Documentation](https://pro.arcgis.com/en/pro-app/3.4/help/analysis/geostatistical-analyst/how-inverse-distance-weighted-interpolation-works.htm) · pro.arcgis.com

The example is synthetic. The choice of distinctions and their application are editorial.
