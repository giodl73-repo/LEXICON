# Terrain gradient and horizontal run

Status: candidate anchor entry

## Orientation

Percent grade expresses rise relative to horizontal run. An angle expresses inclination relative to the horizontal. An average along a specified line can differ from the steepest local change represented by a terrain grid.

**Does a fifty percent slope make a forty-five degree angle?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `slope-rise` | What elevation difference is measured? | vertical change in matching units |
| `horizontal-run` | Which distance lies in the horizontal plane? | plan distance between endpoints |
| `grade-percent` | How is the ratio displayed? | rise per hundred units of run |
| `inclination-angle` | What angle gives the same ratio? | inclination from the horizontal |
| `slope-support` | Over what area is change estimated? | transect or cell neighborhood |

## Root factorization

```text
terrain-gradient
  := vertical change in matching units
   x plan distance between endpoints
   x rise per hundred units of run
   x inclination from the horizontal
   x transect or cell neighborhood
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Percent and degree slope | both describe inclination | Equal rise and run give 100 percent and 45 degrees. |

## Dependencies and stopping boundary

A terrain model can estimate local gradient from neighboring cells. A transect gives a different summary. A route distance along the slope cannot replace its horizontal run.

## Selection procedure

**Worked example** · The rise is 25 m over 50 m horizontally. The grade is 50 percent.

The rise is half the run. A forty-five degree slope would rise the full 50 m.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Slope legend | Recover the horizontal reference behind the number. |

## Failure signs

A percent sign is read as a degree mark.

## Cross-references

- [Comparative Quantity](comparative-quantity.md)
- [Geometric Measure](geometric-measure.md)
- [Vertical datums and height reference surfaces](vertical-datum.md)
- [Contour intervals and elevation change](contour-interval.md)

## Sources and provenance

- [How slope works, Esri](https://pro.arcgis.com/en/pro-app/2.7/tool-reference/spatial-analyst/how-slope-works.htm) · pro.arcgis.com
- [Understanding slope, Esri](https://pro.arcgis.com/en/pro-app/3.4/tool-reference/3d-analyst/understanding-slope.htm) · pro.arcgis.com
- [Topographic mapping, USGS](https://pubs.usgs.gov/gip/topomapping/topo.html) · pubs.usgs.gov

The example is synthetic. The choice of distinctions and their application are editorial.
