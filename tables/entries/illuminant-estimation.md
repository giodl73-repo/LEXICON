# Automatic white balance and the estimate of the light

Status: candidate anchor entry

## Orientation

A camera’s auto white balance estimates the color of the illumination from scene statistics, candidate neutral regions or other available cues. It can then adjust channel gains so an estimated neutral appears neutral. A scene dominated by one color can mislead the estimate. Mixed lighting can defeat a single global correction.

**How can a camera tell whether the wall is blue or the light is blue?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `light-estimate` | What color of light does the processor assume? | estimated illuminant |
| `neutral-anchor` | Which surface supplies a known neutral comparison? | reference patch |
| `channel-gain` | How does the processor scale the color channels? | white-balance adjustment |
| `mixed-illumination` | Do different regions receive different light? | spatial variation of illumination |
| `rendering-intent` | Is neutral reproduction the desired result? | color rendering goal |

## Root factorization

```text
illuminant-estimation
  := estimated illuminant
   x reference patch
   x white-balance adjustment
   x spatial variation of illumination
   x color rendering goal
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Neutral material and neutral pixel | the image can look gray | Check whether the patch was known to be neutral under the subject’s light or became gray only after processing. |

## Dependencies and stopping boundary

Color temperature alone cannot describe every color cast. The exact auto estimate is camera-specific, and a photographer may prefer a warm rendering.

## Selection procedure

**Worked example** · A frame filled by a blue mural looks dull gray under auto correction. A neutral card is photographed beside the mural in the same light.

Use the card as a comparison for the estimate and inspect whether the mural regains its blue. A card by a differently lit window would test another illuminant.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Camera setting guide | Diagnose when the algorithm has confused subject color with light color. |

## Failure signs

A photographer assumes a scene full of blue fabric should average to gray.

## Cross-references

- [Correlated color temperature and the color of a light source](correlated-color-temperature.md)
- [Surface reflectance and atmospheric correction](surface-reflectance.md)
- [Photographic exposure and lost highlight detail](camera-exposure.md)
- [Photon noise, read noise and camera gain](image-sensor-noise.md)

## Sources and provenance

- [Adobe, color adjustments in Camera Raw](https://helpx.adobe.com/camera-raw/desktop/using/make-color-tonal-adjustments-camera.html) · helpx.adobe.com
- [Cambridge in Colour, white balance](https://www.cambridgeincolour.com/tutorials/white-balance.htm) · www.cambridgeincolour.com

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
