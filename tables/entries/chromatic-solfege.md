# Chromatic syllables in movable-do solfège

Status: candidate anchor entry

## Orientation

In a common major-key movable-do system, di raises do by a semitone and ra lowers re by a semitone. Fi raises fa, while se lowers sol. With C as do, C sharp is di and D flat is ra. An equal-tempered keyboard can use one key for both spellings. The syllables preserve different scale-degree relationships.

**What names do the semitones have in solfège?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `solfege-system` | Is do movable or a fixed pitch name? | naming convention |
| `tonic-assignment` | Which pitch is do in the current passage? | local reference |
| `unaltered-degree` | Which scale degree is being changed? | base degree |
| `chromatic-alteration` | Is that degree raised or lowered? | direction of alteration |
| `enharmonic-spelling` | Which written alteration is intended on a shared key? | functional spelling |

## Root factorization

```text
chromatic-solfege
  := naming convention
   x local reference
   x base degree
   x direction of alteration
   x functional spelling
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| One piano key and one syllable | a singer aims at a pitch | Read the written degree and its alteration before naming the pitch. A raised lower neighbor and a lowered upper neighbor can sound alike. |

## Dependencies and stopping boundary

Fixed-do systems and other teaching traditions may use different syllables. A shared key does not settle tuning or spelling in every musical setting.

## Selection procedure

**Worked example** · A pupil calls every black key between C and D di, even when it is written as D flat in C major.

Trace it back to re lowered. Ra expresses that spelling in this system. A recording of the isolated key would leave the choice open.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Pitch-name chart | Show why the same keyboard location can need two different answers. |

## Failure signs

A learner memorizes a syllable for each physical key and loses the relationship to the tonic.

## Cross-references

- [Transposing instruments and sounding pitch](instrument-transposition.md)
- [Tuning reference and interval system](tuning-reference.md)
- [Melodic contour and interval size](melodic-contour.md)
- [Counterpoint and harmony in the same passage](counterpoint-harmony.md)

## Sources and provenance

- [University of Utah, Foundations of Aural Skills on solfège](https://uen.pressbooks.pub/auralskills/chapter/solfege/) · uen.pressbooks.pub
- [Florida State, systems of pitch solmization](https://myweb.fsu.edu/nrogers/Handouts/Pitch_Solmization_Handout.pdf) · myweb.fsu.edu
- [Open Music Theory, modes and the chromatic scale](https://viva.pressbooks.pub/openmusictheory/chapter/intro-to-diatonic-modes-and-the-chromatic-scale/) · viva.pressbooks.pub

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
