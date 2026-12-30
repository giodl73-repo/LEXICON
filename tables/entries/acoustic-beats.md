# Beats and the difference between nearby frequencies

Status: candidate anchor entry

## Orientation

At a listening point two nearby sinusoidal pressure waves drift in and out of phase. Their sum produces a varying amplitude. For two steady tones the beat rate in cycles per second is the absolute difference of their frequencies in hertz. A large level difference can make the modulation shallow.

**Why does a pair of steady tones pulse in loudness?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `component-frequencies` | Which two steady frequencies reach the listener? | input tones |
| `pressure-sum` | Which signed oscillations overlap at the ear? | sound pressure combination |
| `beat-rate` | How often do successive loudness maxima recur? | absolute frequency difference |
| `modulation-depth` | How much does the envelope rise and fall? | strength of beating |
| `listening-window` | Is the observation long enough to resolve successive maxima? | timing evidence |

## Root factorization

```text
acoustic-beats
  := input tones
   x sound pressure combination
   x absolute frequency difference
   x strength of beating
   x timing evidence
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Beat rate and tone frequency | each is expressed in hertz | Follow the slow recurrence of the envelope separately from the rapid pressure oscillations. |

## Dependencies and stopping boundary

A rhythmic source can also pulse in level. Change one component frequency before attributing the modulation to beats.

## Selection procedure

**Worked example** · A tuning exercise combines tones at 440 and 443 hertz.

Expect three amplitude maxima per second. Lower the upper tone to 441 hertz and look for the rate to slow to one per second.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Frequency list | Connect a slow audible fluctuation to two far faster oscillations. |

## Failure signs

A technician assigns the pitch of the combined sound to the three-hertz difference.

## Cross-references

- [Periodic and Wave Quantity](periodic-wave-quantity.md)
- [Sound production and audition](sound-audition.md)
- [Timbre and the quality of a sound](timbre.md)
- [Superposition, cancellation and nodes](wave-superposition.md)

## Sources and provenance

- [LibreTexts, superposition and interference](https://phys.libretexts.org/Courses/University_of_California_Davis/Physics_9B_Fall_2020_Taufour/01%3A_Waves/1.04%3A_Superposition_and_Interference) · phys.libretexts.org
- [OpenStax, sound interference and resonance](https://openstax.org/books/physics/pages/14-4-sound-interference-and-resonance) · openstax.org
- [Physics Classroom, interference and beats](https://www.physicsclassroom.com/getattachment/Physics-Video-Tutorial/Sound-Waves/Interference-and-Beats/Lecture-Notes/LessonNotes.pdf?disposition=inline&ext=.pdf&lang=en-US) · www.physicsclassroom.com

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
