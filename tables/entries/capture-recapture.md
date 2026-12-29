# Marked encounters and population estimates

Status: candidate anchor entry

## Orientation

A two-occasion estimate relates marked animals in the first sample to the proportion marked in the second. It depends on retained identities, a sufficiently closed population and a defensible account of encounter probabilities.

**How can overlap between two animal surveys inform abundance?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `marked-release` | How many known individuals can reappear? | identified animals available after the first occasion |
| `second-sample` | How many distinct animals entered the second sample? | different animals observed on the next occasion |
| `recapture-overlap` | How many of the later animals were already marked? | identities shared across samples |
| `population-closure` | Did the pool of possible animals change? | births, deaths and movement during the survey |
| `encounter-heterogeneity` | Which animals are more likely to appear twice? | differences in individual chances of detection |

## Root factorization

```text
capture-recapture
  := identified animals available after the first occasion
   x different animals observed on the next occasion
   x identities shared across samples
   x births, deaths and movement during the survey
   x differences in individual chances of detection
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Few recaptures and a large population | small overlap between lists | Check mark loss, movement and unequal encounter chances before treating low overlap as a population signal. |

## Dependencies and stopping boundary

Sampling defines the target and sample. Recapture adds a second occasion and identity overlap as information about the unobserved fraction.

## Selection procedure

**Worked example** · Ten animals are identified first. Four of twenty in a second list match. A simple ratio gives 10 divided by 0.2, or 50.

Present 50 as a model-dependent estimate and inspect the small overlap and identification uncertainty.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Two survey lists | Report shared individuals and the assumptions that make them informative. |

## Failure signs

An unreadable mark is counted as proof of a new animal.

## Cross-references

- [Population, Sample, Estimand, Estimate, and Generalization](sampling-generalization.md)
- [Probability, Risk, and Uncertainty](probability-risk-uncertainty.md)
- [Camera detections, visits and individuals](camera-trap-encounter.md)

## Sources and provenance

- [Capture-Mark-Recapture Science — U.S. Geological Survey](https://www.usgs.gov/centers/eesc/science/capture-mark-recapture-science?qt-science_center_objects=0) · www.usgs.gov
- [Robustness of closed capture-recapture methods to violations of the closure assumption — U.S. Geological Survey](https://www.usgs.gov/publications/robustness-closed-capture-recapture-methods-violations-closure-assumption) · www.usgs.gov

The example is synthetic. The choice of distinctions and their application are editorial.
