# Perceptual sensitivity and response criterion

Status: candidate anchor entry

## Orientation

Signal detection theory separates the ability to discriminate a signal from noise from the criterion used to report its presence. A shift toward reporting more events can raise both hit and false alarm rates. Both trial types are needed to interpret the change.

**Did the observer become more sensitive or more willing to say yes?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `signal-present-trial` | When was the target actually present? | stimulus condition and ground truth |
| `observer-hit` | Which reports correctly identified a target? | positive report on a signal trial |
| `observer-false-alarm` | Which reports occurred without a target? | positive report on a noise trial |
| `response-criterion` | How ready is the observer to say yes? | evidence needed to report presence |
| `perceptual-sensitivity` | How well can the observer discriminate the conditions? | separation of response distributions |

## Root factorization

```text
signal-detection
  := stimulus condition and ground truth
   x positive report on a signal trial
   x positive report on a noise trial
   x evidence needed to report presence
   x separation of response distributions
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Sensitivity and willingness to respond | an increase in detections | Inspect false alarms as well as hits, using a model suited to the task before inferring a sensitivity change. |

## Dependencies and stopping boundary

Perception identifies how a stimulus is experienced. This entry distinguishes discrimination from the reporting choice. Inferring a latent sensitivity parameter requires further model assumptions.

## Selection procedure

**Worked example** · On two panels of equal size a listener reports more faint tones after receiving a reward for each detection. Reports on silent trials also increase.

Compare the two rates under both payoffs. A lower decision criterion could change both.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Hit tally | Recover performance on trials without the stimulus. |

## Failure signs

A high hit rate is interpreted as exceptional hearing without examining silent trials.

## Cross-references

- [Perception, Sensation, Appearance, Illusion, and Hallucination](perception-sensation-appearance-illusion-hallucination.md)
- [Information, Data, Record, Schema, Signal, and Noise](information-data-signal-noise.md)
- [Classification threshold and confusion matrix](classification-threshold.md)

## Sources and provenance

- [Signal Detection Theory](https://www.cns.nyu.edu/~david/courses/perception/lecturenotes/sdt/sdt.html) · www.cns.nyu.edu
- [WISE » Signal Detection: d’ Defined](https://wise.cgu.edu/wise-tutorials/tutorial-signal-detection-theory/signal-detection-d-defined-2/) · wise.cgu.edu
- [Sensation versus Perception - Psychology 2e — OpenStax](https://openstax.org/books/psychology-2e/pages/5-1-sensation-versus-perception) · openstax.org

The example is synthetic. The choice of distinctions and their application are editorial.
