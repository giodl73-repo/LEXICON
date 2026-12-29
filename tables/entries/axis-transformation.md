# Axis transformation and visual distance

Status: candidate anchor entry

## Orientation

An axis maps values to positions. On a linear scale equal distances represent equal additive changes. On a logarithmic scale they represent equal ratios. Comparing slopes across panels also depends on their dimensions and ranges.

**What change in a quantity does equal spacing on this axis represent?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `axis-domain` | Which interval of data values appears? | values included in the display |
| `axis-transformation-rule` | How are values placed along the axis? | value to position function |
| `tick-interval` | What difference or ratio separates adjacent ticks? | label sequence and spacing |
| `visual-baseline` | Where does the displayed length start? | position used as the origin of a mark |
| `panel-aspect-ratio` | How could stretching the panel change the apparent slope? | physical height relative to width |

## Root factorization

```text
axis-transformation
  := values included in the display
   x value to position function
   x label sequence and spacing
   x position used as the origin of a mark
   x physical height relative to width
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| A constant increase and a constant ratio | a straight line across equally timed observations | Check whether the vertical axis advances by differences or by ratios between ticks. |

## Dependencies and stopping boundary

Conversion changes numerical representation between units. A visual transformation maps those values to a surface. Choosing a model of growth requires additional analysis.

## Selection procedure

**Worked example** · One graph labels equally spaced heights 1, 10 and 100. Another labels them 1, 2 and 3.

A one-step move multiplies the first value by ten in one panel and adds one in the other.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Line chart | Read the meaning of equal distances before comparing slopes. |

## Failure signs

A reader subtracts tick labels as though all adjacent distances represented the same increase.

## Cross-references

- [Visual composition and viewpoint](visual-viewpoint.md)
- [Quantity Value, Numerical Value, Unit, Dimension, and Conversion](quantity-value-unit-conversion.md)
- [Color scales and the meaning of a legend](color-scale.md)

## Sources and provenance

- [Wilke, Coordinate systems and axes](https://clauswilke.com/dataviz/coordinate-systems-axes.html) · clauswilke.com
- [Wilke, Mapping data onto aesthetics](https://clauswilke.com/dataviz/aesthetic-mapping.html) · clauswilke.com

The example is synthetic. The choice of distinctions and their application are editorial.
