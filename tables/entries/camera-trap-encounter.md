# Camera detections, visits and individuals

Status: candidate anchor entry

## Orientation

A trigger can yield multiple images. A time rule can group images into encounters, and identity evidence can link encounters to animals. Each step changes what the count means.

**Did the camera record several animals or several passages?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `camera-trigger` | How many activations occurred? | activation time and device |
| `image-burst` | Which photographs belong together? | frames associated with a trigger |
| `encounter-interval` | Where does one visit end under the chosen rule? | gap used to separate visits |
| `individual-identification` | Which encounters can be linked to the same animal? | marks or other identity evidence |
| `camera-effort` | How much effective observation was available? | operating time and field of view |

## Root factorization

```text
camera-trap-encounter
  := activation time and device
   x frames associated with a trigger
   x gap used to separate visits
   x marks or other identity evidence
   x operating time and field of view
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Separate visits and separate animals | a gap between image sequences | Use the gap to define visits and independent identity evidence to distinguish animals. |

## Dependencies and stopping boundary

Duplicate enumeration concerns repeated counting of units. Camera records first require a rule for constructing encounters and linking them to individuals.

## Selection procedure

**Worked example** · Eight frames form two visits an hour apart. A broken stripe pattern matches across the visits.

Report two visits and one recognized individual, with the identification basis.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Photo count | Keep triggers, visits and identifiable animals in separate columns. |

## Failure signs

A half-hour gap is treated as a unique animal identifier.

## Cross-references

- [Census enumeration and coverage](census-coverage.md)
- [Persistence, Endurance, Perdurance, Continuity, and Replacement](persistence-endurance-perdurance-continuity-replacement.md)
- [Marked encounters and population estimates](capture-recapture.md)

## Sources and provenance

- [Science, conservation, and camera traps — U.S. Geological Survey](https://www.usgs.gov/publications/science-conservation-and-camera-traps) · www.usgs.gov
- [Evaluation of camera trap-based abundance estimators for unmarked populations — U.S. Geological Survey](https://www.usgs.gov/publications/evaluation-camera-trap-based-abundance-estimators-unmarked-populations) · www.usgs.gov

The example is synthetic. The choice of distinctions and their application are editorial.
