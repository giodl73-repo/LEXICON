# Photographic exposure and lost highlight detail

Status: candidate anchor entry

## Orientation

Light reaching the recording surface depends on illumination, aperture and exposure time. A bright region in a rendered image can lose variation during capture or later processing. The recorded values help locate the loss.

**What evidence locates a loss of detail at capture?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `exposure-interval` | How long did the surface receive light? | time available for accumulation |
| `aperture-setting` | What opening admitted the light? | working lens aperture |
| `capture-level` | Which values were recorded before rendering? | signal at the capture stage |
| `highlight-clipping` | How much of the patch reaches the ceiling? | extent of saturated values |
| `rendered-brightness` | How were the values mapped for viewing? | brightness in the selected output |

## Root factorization

```text
camera-exposure
  := time available for accumulation
   x working lens aperture
   x signal at the capture stage
   x extent of saturated values
   x brightness in the selected output
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Exposure and display brightness | both affect light appearance | Check the recording before changing the display curve. |

## Dependencies and stopping boundary

An instrument has a limited response range. A clipped preview cannot establish that the original capture has lost the same information.

## Selection procedure

**Worked example** · A white collar looks featureless on screen. The source file still distinguishes its pleats.

Locate the lost variation in rendering before proposing another sitting.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Camera settings | Follow the signal through capture and display. |

## Failure signs

Increasing screen brightness is described as adding light to the exposure.

## Cross-references

- [Error, Bias, Accuracy, Trueness, Precision, Resolution, and Calibration](measurement-quality.md)
- [Perception, Sensation, Appearance, Illusion, and Hallucination](perception-sensation-appearance-illusion-hallucination.md)
- [Access copy and preservation surrogate](preservation-surrogate.md)
- [Motion blur and movement during exposure](motion-blur.md)

## Sources and provenance

- [Aperture and shutter speed](https://files.canon-europe.com/files/webcontent/rf-lens-world/knowledge/shutter/index.html) · files.canon-europe.com
- [Understanding Shutter Speed: Capturing Time in Photography](https://www.nikonusa.com/learn-and-explore/c/tips-and-techniques/understanding-shutter-speed) · www.nikonusa.com
- [Aperture, shutter speed and ISO, Sony](https://www.sony.com/electronics/support/cameras-camcorders/articles/00025973) · www.sony.com

The example is synthetic. The choice of distinctions and their application are editorial.
