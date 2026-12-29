# Transposing instruments and sounding pitch

Status: candidate anchor entry

## Orientation

An instrument's transposition relates a written pitch to its sounding pitch. Comparing parts requires the direction and size of the offset, including any octave displacement. Written agreement can conceal a difference in sound.

**Can two different written pitches call for the same sounding pitch?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `written-pitch` | What does the part display? | pitch in the instrument's notation |
| `transposition-offset` | How does the written value map to sound? | directed interval specified for the instrument |
| `sounding-pitch` | Which pitch should result? | pitch on a common sounding basis |
| `octave-displacement` | Does the offset include a whole octave? | register difference beyond pitch class |
| `unison-test` | Do the realized targets coincide? | comparison after converting both parts |

## Root factorization

```text
instrument-transposition
  := pitch in the instrument's notation
   x directed interval specified for the instrument
   x pitch on a common sounding basis
   x register difference beyond pitch class
   x comparison after converting both parts
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Transposing notation and moving the music | written pitches change | Check whether the sounding target also moves. |

## Dependencies and stopping boundary

An arrangement can redistribute parts and change their register. The notation conversion alone does not require such a change.

## Selection procedure

**Worked example** · Two players report the same sounding target. Their individual written parts use different offsets.

Convert each part toward sound using the offset for its instrument before flagging a copying error.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Part comparison | Put the two written instructions on one sounding basis. |

## Failure signs

Only the pitch class is checked when the brief requires exact unison.

## Cross-references

- [Arrangement and adaptation in performance](performance-arrangement.md)
- [Quantity Value, Numerical Value, Unit, Dimension, and Conversion](quantity-value-unit-conversion.md)
- [Similarity, Difference, Analogy, Equivalence, and Match](similarity-difference-analogy-equivalence-match.md)
- [Melodic contour and interval size](melodic-contour.md)

## Sources and provenance

- [Transposing instruments, Texas A&M](https://odp.library.tamu.edu/stepstomusictheory/chapter/transposing-instruments/) · odp.library.tamu.edu
- [Instrument transpositions, University of Texas at El Paso](https://utminers.utep.edu/charlesl/transpose.html) · utminers.utep.edu

The example is synthetic. The choice of distinctions and their application are editorial.
