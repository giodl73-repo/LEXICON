# Binocular disparity and motion parallax

Status: candidate anchor entry

## Orientation

The two eyes see a scene from slightly different positions. Binocular disparity can support depth judgments. As one eye moves through a scene, relative image motion also carries information about depth. Occlusion, perspective and familiar size can help even in a still image. Identify which information a demonstration preserves.

**How can depth appear with only one eye open?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `viewpoint-geometry` | How many viewing positions contribute? | source views |
| `retinal-disparity` | How do corresponding features differ between the two eyes? | binocular relation |
| `motion-parallax` | How do projected positions shift during observer motion? | motion-dependent relation |
| `pictorial-depth` | What can a single static view convey? | occlusion and perspective cues |
| `depth-order-report` | Which object is judged nearer? | ordinal percept |

## Root factorization

```text
depth-cues
  := source views
   x binocular relation
   x motion-dependent relation
   x occlusion and perspective cues
   x ordinal percept
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Disparity and motion parallax | different views of a scene | Compare two eyes at one instant with a single eye moving over time. |

## Dependencies and stopping boundary

A depth order can be available without a precise distance. A cue may conflict with the physical arrangement in a constructed display.

## Selection procedure

**Worked example** · Look through a window with one eye and move sideways. A nearby post shifts against a distant hill.

Compare with a still view from one position. The new relative motion supplies a cue even with the second eye closed.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| List of depth cues | Design a comparison that keeps one source of depth information while removing another. |

## Failure signs

Closing one eye is assumed to eliminate every indication of depth.

## Cross-references

- [Perception, Sensation, Appearance, Illusion, and Hallucination](perception-sensation-appearance-illusion-hallucination.md)
- [Geometric Object, Point, Curve, Path, Length, Shape, Angle, Coordinate System, Reference Frame, and Unit Circle](geometric-reference-structure.md)
- [Motion Measure](motion-measure.md)
- [Color constancy under a change of light](color-constancy.md)

## Sources and provenance

- [NYU, perception of depth and size](https://www.cns.nyu.edu/~msl/courses/0022X/lecturenotes/depth/depth-size.html) · www.cns.nyu.edu
- [Depth perception from motion parallax](https://pmc.ncbi.nlm.nih.gov/articles/PMC4901450/) · pmc.ncbi.nlm.nih.gov
- [Webvision, perception of depth](https://www.webvision.pitt.edu/book/part-viii-psychophysics-of-vision/perception-of-depth/) · www.webvision.pitt.edu

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
