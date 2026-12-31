# Depth of field and acceptable sharpness

Status: candidate anchor entry

## Orientation

Depth of field describes a range of object distances judged acceptably sharp under stated conditions. Focus distance, aperture, focal length and the viewing criterion matter. Changing the enlargement alone can change the judgment.

**How much of a scene appears sharp enough at the intended viewing size?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `focus-distance` | Where was the lens focused? | distance to the selected plane |
| `aperture-effect` | Which aperture was used for the comparison? | lens opening at exposure |
| `sharpness-condition` | At what scale is blur judged? | viewing or reproduction criterion |
| `defocus-diameter` | How wide is the spread of a point? | blur at the tested distance |
| `near-far-limit` | Where does the test first fail on either side? | accepted interval around focus |

## Root factorization

```text
depth-of-field
  := distance to the selected plane
   x lens opening at exposure
   x viewing or reproduction criterion
   x blur at the tested distance
   x accepted interval around focus
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Focus plane and depth of field | the image looks sharp | Distinguish the selected distance from the range passing a visibility test. |

## Dependencies and stopping boundary

Viewpoint locates the scene. Apparent sharpness additionally depends on lens and viewing conditions. Motion needs a separate test.

## Selection procedure

**Worked example** · Two face cards stand at different depths. Both look sharp in a small print and only the near one in an enlargement.

Keep the focus setting fixed and report which output each judgment concerns.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Lens scale | Tie the accepted depth range to a viewing condition. |

## Failure signs

One focused distance is reported as a range with no sharpness criterion.

## Cross-references

- [Visual composition and viewpoint](visual-viewpoint.md)
- [Error, Bias, Accuracy, Trueness, Precision, Resolution, and Calibration](measurement-quality.md)
- [Color scales and the meaning of a legend](color-scale.md)
- [Motion blur and movement during exposure](motion-blur.md)

## Sources and provenance

- [Understanding Maximum Aperture](https://www.nikonusa.com/learn-and-explore/c/tips-and-techniques/understanding-maximum-aperture) · www.nikonusa.com
- [Aperture and shutter speed](https://files.canon-europe.com/files/webcontent/rf-lens-world/knowledge/shutter/index.html) · files.canon-europe.com
- [Aperture and depth of field, Sony](https://www.sony.com/za/electronics/what-is-aperture-depth-of-field) · www.sony.com

The example is synthetic. The choice of distinctions and their application are editorial.
