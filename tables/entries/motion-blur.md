# Motion blur and movement during exposure

Status: candidate anchor entry

## Orientation

Motion blur records displacement of an image during the exposure. A camera following a rider can keep the rider nearly stationary in the frame while the background streaks. Compare movement relative to the sensor.

**Whose movement produced the streak in a photograph?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `streak-reference` | Relative to what is movement measured? | frame used to track the image |
| `shutter-window` | Which interval contributes to the streak? | duration of recorded motion |
| `image-travel` | How far did the image move while exposed? | projected path on the recording surface |
| `pan-tracking` | Which movement did the camera follow? | motion shared with a subject |
| `stationary-landmark` | What should remain still in the scene? | background reference for camera motion |

## Root factorization

```text
motion-blur
  := frame used to track the image
   x duration of recorded motion
   x projected path on the recording surface
   x motion shared with a subject
   x background reference for camera motion
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Motion blur and defocus | a softened edge | Compare the directions of streaks with sharp stationary features at the same distance. |

## Dependencies and stopping boundary

Travel speed cannot predict a streak without projection and time. A visible line alone may leave several paths possible.

## Selection procedure

**Worked example** · A runner's number is clear while fixed railings streak sideways.

Test whether the camera followed the runner before inferring that the railings moved.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Shutter log | Relate image travel to the motion of the camera and the subject. |

## Failure signs

A sharp rider is counted as a stationary rider.

## Cross-references

- [Motion Measure](motion-measure.md)
- [Instant, Duration, Interval, Deadline, and Schedule](temporal-organization.md)
- [Visual composition and viewpoint](visual-viewpoint.md)
- [Photographic exposure and lost highlight detail](camera-exposure.md)

## Sources and provenance

- [Aperture and shutter speed](https://files.canon-europe.com/files/webcontent/rf-lens-world/knowledge/shutter/index.html) · files.canon-europe.com
- [Understanding Shutter Speed: Capturing Time in Photography](https://www.nikonusa.com/learn-and-explore/c/tips-and-techniques/understanding-shutter-speed) · www.nikonusa.com
- [Photographing Sports Indoors and Out](https://www.nikonusa.com/learn-and-explore/c/tips-and-techniques/photographing-sports-indoors-and-out) · www.nikonusa.com

The example is synthetic. The choice of distinctions and their application are editorial.
