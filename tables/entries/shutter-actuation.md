# Time-lapse intervals and mechanical shutter wear

Status: candidate anchor entry

## Orientation

Count actual still exposures and identify the shutter mode. A mechanical capture moves shutter components and repeated actuations add cycles. A fully electronic capture can avoid those curtain movements. A time-lapse movie may contain many captures even when saved as one file. Check the model’s manual and operating mode.

**Does every frame in a time-lapse cost a shutter cycle?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `capture-schedule` | How many intervals and exposures per interval were requested? | planned capture count |
| `completed-exposures` | How many exposures actually occurred? | recorded capture events |
| `curtain-mode` | Which exposures move a mechanical curtain? | shutter mechanism |
| `actuation-count` | How many cycles follow under this operating mode? | mechanical usage |
| `rated-durability` | What does the maker’s endurance test describe? | scope of a cycle rating |

## Root factorization

```text
shutter-actuation
  := planned capture count
   x recorded capture events
   x shutter mechanism
   x mechanical usage
   x scope of a cycle rating
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Frame count and actuation count | repeated captures occur | Check for an electronic mode, bursts, skipped intervals or a rendering made by duplicating frames. |

## Dependencies and stopping boundary

A durability test is not a failure date for an individual camera. Electronic shutters can bring other image effects such as distortion of moving subjects.

## Selection procedure

**Worked example** · A sequence schedules one picture every ten seconds for 600 completed intervals and exports a single movie.

With one full mechanical cycle per capture the mechanism adds 600 cycles. A confirmed fully electronic sequence would not add those curtain cycles.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Camera specification | Translate a recording plan into actual use of a particular mechanism. |

## Failure signs

An estimate divides a published cycle rating by the number of movie files.

## Cross-references

- [Cyclic loading and fatigue damage](fatigue-loading.md)
- [Motion blur and movement during exposure](motion-blur.md)
- [Reliability, Availability, Maintainability, Resilience, and Recovery](dependability-reliability-availability-resilience.md)
- [Photon noise, read noise and camera gain](image-sensor-noise.md)

## Sources and provenance

- [Canon, interval timer shooting](https://cam.start.canon/en/C026/manual/html/UG-04_Shooting_0470.html) · cam.start.canon
- [Nikon, silent electronic photography](https://onlinemanual.nikonimglib.com/z50/en/05_basic_settings_03.html) · onlinemanual.nikonimglib.com
- [Nikon D3, shutter testing and specifications](https://www.nikonusa.com/fileuploads/pdfs/D3_brochure.pdf) · www.nikonusa.com

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
