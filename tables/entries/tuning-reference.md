# Tuning reference and interval system

Status: candidate anchor entry

## Orientation

A tuning reference fixes an anchor. A tuning system specifies relationships to other pitches. Different systems can agree at the anchor and give different results elsewhere. A performance can also depart from a specified system.

**Does agreement at one reference frequency bring two instruments into tune throughout?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `pitch-standard` | Which frequency anchors the comparison? | stated reference frequency |
| `interval-system` | What governs the distances from the anchor? | rule for distributing intervals |
| `temperament-choice` | Which relationships have been adjusted? | allocation of tuning differences |
| `tuning-test` | Where are two settings compared? | observations away from the anchor |
| `pitch-drift` | Does the reference persist? | variation during the comparison |

## Root factorization

```text
tuning-reference
  := stated reference frequency
   x rule for distributing intervals
   x allocation of tuning differences
   x observations away from the anchor
   x variation during the comparison
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Reference agreement and system agreement | one shared pitch | Compare how each system locates additional pitches relative to its anchor. |

## Dependencies and stopping boundary

Frequency describes a physical rate. A tuning claim adds musical relationships. A match at sampled points cannot guarantee stable performance.

## Selection procedure

**Worked example** · Two digital instruments use the same reference frequency and different temperament settings.

Check the interval rule before treating the shared reference as a complete tuning description.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Tuning label | Separate the choice of anchor from the distribution of pitches. |

## Failure signs

A single matched reading is generalized to the entire range.

## Cross-references

- [Periodic and Wave Quantity](periodic-wave-quantity.md)
- [Sound production and audition](sound-audition.md)
- [Error, Bias, Accuracy, Trueness, Precision, Resolution, and Calibration](measurement-quality.md)
- [Transposing instruments and sounding pitch](instrument-transposition.md)

## Sources and provenance

- [A Note on Pitch and Frequency, UC San Diego](https://musicweb.ucsd.edu/~trsmyth/am171/Note_on_Pitch.html) · musicweb.ucsd.edu
- [Psychoacoustics, Carnegie Mellon University](https://www.cs.cmu.edu/~15322/book/ch15/01.html) · www.cs.cmu.edu

The example is synthetic. The choice of distinctions and their application are editorial.
