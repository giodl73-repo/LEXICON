# False-color composite and channel assignment

Status: candidate anchor entry

## Orientation

A composite assigns selected spectral bands to visible display channels. A false-color rendering can make a property outside human vision easy to see. The displayed hue depends on band choice, channel order and display scaling.

**Why does the same forest appear red in one photograph and green in another?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `spectral-band-choice` | What portion of the spectrum does each input represent? | wavelength intervals selected |
| `channel-assignment` | Which measurement controls each displayed color? | input bands mapped to red, green and blue |
| `display-stretch` | How does a change in intensity appear on screen? | input range and display levels |
| `color-interpretation-key` | What feature might the displayed hue suggest? | channel recipe and interpretation |
| `composite-comparability` | Which visual differences survive a shared rendering? | common rendering across images |

## Root factorization

```text
false-color-composite
  := wavelength intervals selected
   x input bands mapped to red, green and blue
   x input range and display levels
   x channel recipe and interpretation
   x common rendering across images
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| A red object and a red channel response | a red patch on the screen | Inspect the channel recipe. Near-infrared reflectance can drive the red channel even when visible leaves look green. |

## Dependencies and stopping boundary

Montage studies the relation between selected images. This entry concerns the construction of one display from several measurements. The display alone cannot establish a material's identity.

## Selection procedure

**Worked example** · A forest canopy looks red when the near-infrared band drives red. The same scene appears green in a visible-band composite.

Render both dates with the same band assignment and stretch before describing a color difference.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Satellite photograph | Read band assignment and stretch before interpreting color change. |

## Failure signs

A change in the display recipe is described as autumn leaf color.

## Cross-references

- [Image sequence and montage](image-montage.md)
- [Visual composition and viewpoint](visual-viewpoint.md)
- [Surface reflectance and atmospheric correction](surface-reflectance.md)

## Sources and provenance

- [Why is that Forest Red and that Cloud Blue? How to Interpret a False-Color Satellite Image - NASA Science](https://science.nasa.gov/earth/earth-observatory/how-to-interpret-a-false-color-satellite-image/) · science.nasa.gov
- [How To Make a True-Color Landsat 8 Image - NASA Science](https://science.nasa.gov/blogs/earth-matters/2013/10/22/how-to-make-a-true-color-landsat-8-image/) · science.nasa.gov

The example is synthetic. The choice of distinctions and their application are editorial.
