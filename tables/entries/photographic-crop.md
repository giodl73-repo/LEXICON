# Photographic cropping and the source frame

Status: candidate anchor entry

## Orientation

Cropping sets a smaller image boundary within an existing picture. Comparing edges can distinguish exclusion at printing or publication from exclusion when the photograph was taken.

**Was a figure outside the camera frame or removed when the picture was printed?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `camera-frame` | What survives at the limits of the exposure? | outer recorded image |
| `crop-window` | Which area did the editor retain? | rectangle selected for reproduction |
| `crop-anchor` | How can the two versions be aligned? | shared landmark within the frame |
| `crop-edge` | Where does a feature disappear? | boundary that removes part of the image |
| `crop-generation` | At which step did the edge move? | first documented narrowing |

## Root factorization

```text
photographic-crop
  := outer recorded image
   x rectangle selected for reproduction
   x shared landmark within the frame
   x boundary that removes part of the image
   x first documented narrowing
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Cropping and enlargement | a subject appears larger | Check how much of the source remains visible at the new scale. |

## Dependencies and stopping boundary

A viewpoint controls the initial scene. A crop changes its surviving extent. An absent figure alone gives no reason for the choice.

## Selection procedure

**Worked example** · A wide negative shows a door and a waiter. A square print ends at the doorpost.

Align the hinges. If the waiter falls beyond the square, the later boundary explains the omission.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Published illustration | Track changes to the image edges across generations. |

## Failure signs

A tighter print becomes evidence that the photographer moved closer.

## Cross-references

- [Visual composition and viewpoint](visual-viewpoint.md)
- [Reproduction and facsimile](facsimile-reproduction.md)
- [Access copy and preservation surrogate](preservation-surrogate.md)
- [Contact sheets and frame selection](contact-sheet.md)

## Sources and provenance

- [Photography and cropping, Georgia Tech](https://comm.gatech.edu/campus-resources/photo-tips) · comm.gatech.edu
- [How people crop photographs, Penn State](https://www.psu.edu/news/research/story/new-computer-model-automatically-aesthetically-crops-photos) · www.psu.edu
- [Magnum Contact Sheets, International Center of Photography](https://www.icp.org/exhibitions/magnum-contact-sheets) · www.icp.org

The example is synthetic. The choice of distinctions and their application are editorial.
