# Color scales and the meaning of a legend

Status: candidate anchor entry

## Orientation

A color scale assigns colors to values or categories. A sequential scheme orders a measure, a diverging scheme emphasizes departure from a center, and a qualitative palette distinguishes categories. A matching hue can conceal different class limits.

**When does the same shade carry the same meaning?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `qualitative-palette` | Which categories differ without an intended order? | category to color assignment |
| `sequential-color-ramp` | Which direction indicates an increase? | ordered values and visual progression |
| `diverging-center` | What does the neutral shade mark? | reference value and two directions |
| `legend-break` | At which values does a shade change? | threshold and endpoint convention |
| `palette-discriminability` | Can readers distinguish adjacent classes? | viewing conditions and distinctness |

## Root factorization

```text
color-scale
  := category to color assignment
   x ordered values and visual progression
   x reference value and two directions
   x threshold and endpoint convention
   x viewing conditions and distinctness
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Shared palette and shared scale | the same printed colors | Trace one color patch to the interval named by each legend, including the endpoint convention. |

## Dependencies and stopping boundary

Artistic composition organizes visual emphasis. This question concerns the data mapping carried by a palette. Readability for a particular audience needs a viewing check.

## Selection procedure

**Worked example** · Two maps use dark green for the highest group. One puts the boundary at 60 percent and the other at 80 percent.

Use the actual cutoffs to compare places. Equal membership in the top local class does not imply the same percentage.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Colored thematic map | Recover the numeric or categorical meaning of a repeated shade. |

## Failure signs

A color change after automatic reclassification is interpreted as a change in the underlying value.

## Cross-references

- [Artwork, Medium, Form, Composition, Style, and Genre](artwork-medium-form-composition-style-genre.md)
- [Evaluation Measure, Scale, Criterion, and Score](evaluation-measure-scale-criterion.md)
- [Axis transformation and visual distance](axis-transformation.md)

## Sources and provenance

- [Wilke, Color basics](https://clauswilke.com/dataviz/color-basics.html) · clauswilke.com
- [Wilke, Common pitfalls of color use](https://clauswilke.com/dataviz/color-pitfalls.html) · clauswilke.com

The example is synthetic. The choice of distinctions and their application are editorial.
