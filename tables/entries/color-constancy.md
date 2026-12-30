# Color constancy under a change of light

Status: candidate anchor entry

## Orientation

Light reaching the eye depends on illumination as well as surface reflectance. Observers can partly stabilize perceived surface color across illuminants using cues from the scene. Specify whether they match apparent surface color or the light in a patch. Constancy is often incomplete.

**Why can a white card still look white when its measured light changes?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `surface-sample` | Which physical patch stays in view? | target reflectance |
| `scene-illuminant` | What changes in the incident light? | illumination condition |
| `surround-reference` | Which neighboring surfaces provide context? | relative scene cues |
| `color-match-task` | What exactly must an observer match? | appearance criterion |
| `constancy-error` | How far does the match shift across lighting? | residual perceptual change |

## Root factorization

```text
color-constancy
  := target reflectance
   x illumination condition
   x relative scene cues
   x appearance criterion
   x residual perceptual change
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Surface match and light match | a color judgment | Ask whether the observer chooses the same material or matches the light arriving from a small region. |

## Dependencies and stopping boundary

Camera white balance also adjusts color appearance. An algorithm’s correction cannot establish a human observer’s experience.

## Selection procedure

**Worked example** · A fabric sample moves from a cool window to a warm lamp. A meter records different light. A shopper selects the same fabric chip in both scenes.

Keep the judging instructions fixed and record the selected chips. Compare the surface choices separately from the meter values.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Color measurement | Specify what stayed stable across the illuminant change. |

## Failure signs

A catalog cites identical color names as evidence of identical spectral measurements.

## Cross-references

- [Perception, Sensation, Appearance, Illusion, and Hallucination](perception-sensation-appearance-illusion-hallucination.md)
- [Correlated color temperature and the color of a light source](correlated-color-temperature.md)
- [Surface reflectance and atmospheric correction](surface-reflectance.md)
- [Auditory streams and a melody that splits in two](auditory-streaming.md)

## Sources and provenance

- [Color perception and constancy, Paton lecture](https://pmc.ncbi.nlm.nih.gov/articles/PMC11514330/) · pmc.ncbi.nlm.nih.gov
- [Cross-illumination color selection](https://pmc.ncbi.nlm.nih.gov/articles/PMC4445272/) · pmc.ncbi.nlm.nih.gov

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
