# Site occupancy and imperfect detection

Status: candidate anchor entry

## Orientation

Occupancy concerns use or presence at a site during a defined period. Detection concerns observing the species given its presence. Repeated visits can inform separate estimates under assumptions about site status and observation conditions.

**Does a silent survey mean the species was absent?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `occupancy-unit` | What area counts as occupied and for how long? | site and period of interest |
| `detection-opportunity` | When could the method have detected the species? | survey effort and conditions |
| `conditional-detection` | How often would a present species be recorded? | chance of observing a present species |
| `detection-history` | Which visits yielded observations at each site? | ordered detections and nondetections |
| `occupancy-closure` | Could arrival or departure explain the sequence? | stability of site status across repeats |

## Root factorization

```text
site-occupancy
  := site and period of interest
   x survey effort and conditions
   x chance of observing a present species
   x ordered detections and nondetections
   x stability of site status across repeats
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| A missed detection and an empty site | a visit with no recorded animal | Examine repeated observations, effective effort and changes in site use before interpreting a zero. |

## Dependencies and stopping boundary

Frame coverage identifies which sites entered the study. Occupancy analysis addresses missed presence within the surveyed sites.

## Selection procedure

**Worked example** · Three of four marsh visits are quiet. A recorder identifies a bird on the fourth visit.

Retain all four results and their conditions. Check whether the bird could have arrived between visits.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Presence map | Distinguish a survey with no detection from a visit with no usable effort. |

## Failure signs

All silent sites are coded as confirmed absence.

## Cross-references

- [Population, Sample, Estimand, Estimate, and Generalization](sampling-generalization.md)
- [Sampling frame and coverage error](frame-coverage.md)
- [Marked encounters and population estimates](capture-recapture.md)

## Sources and provenance

- [Estimating site occupancy rates when detection probabilities are less than one](https://pubs.usgs.gov/publication/5224176) · pubs.usgs.gov
- [Effects of prior detections on estimates of detection probability, abundance, and occupancy — U.S. Geological Survey](https://www.usgs.gov/publications/effects-prior-detections-estimates-detection-probability-abundance-and-occupancy) · www.usgs.gov

The example is synthetic. The choice of distinctions and their application are editorial.
