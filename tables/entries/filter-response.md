# Passband, stopband and a real filter’s transition

Status: candidate anchor entry

## Orientation

A filter’s response changes with frequency. Specify the allowed variation in the passband, the required attenuation in the stopband and the interval available for transition. A quoted cutoff often marks a conventional response level. It need not mark full rejection. Phase or delay can matter even when amplitude is acceptable.

**Does a cutoff of one kilohertz mean everything above it disappears?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `passband-tolerance` | How much gain change is allowed in the useful band? | amplitude specification |
| `cutoff-convention` | Which response level defines the quoted edge? | reference attenuation |
| `transition-width` | How far apart are the pass and stop specifications? | rolloff interval |
| `stopband-test` | Where is the specified rejection demonstrated? | out-of-band attenuation |
| `phase-response` | Which timing relationships survive the filter? | relative phase and delay |

## Root factorization

```text
filter-response
  := amplitude specification
   x reference attenuation
   x rolloff interval
   x out-of-band attenuation
   x relative phase and delay
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Cutoff and stopband edge | each names a frequency boundary | Check the attenuation required at the named frequency. A half-power point may be far from a rejection target. |

## Dependencies and stopping boundary

Testing two frequencies demonstrates the response there. A claim about a whole band requires an adequate sweep or model.

## Selection procedure

**Worked example** · A Butterworth filter has a one-kilohertz half-power cutoff. A customer wants strong rejection at 1.1 kilohertz.

Read the measured response or evaluate the specified order at 1.1 kilohertz. The cutoff alone cannot establish that target.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Filter nameplate | Convert a headline cutoff into a two-band acceptance test. |

## Failure signs

A noise specification is signed off from a single point inside the passband.

## Cross-references

- [Periodic and Wave Quantity](periodic-wave-quantity.md)
- [Sound production and audition](sound-audition.md)
- [Requirement, Specification, Verification, and Validation](requirement-specification-verification-validation.md)
- [Anti-alias filtering before sampling](antialias-filter.md)

## Sources and provenance

- [NI, Butterworth filters](https://www.ni.com/docs/en-US/bundle/ni-scope/page/butterworth-filters.html) · www.ni.com
- [Analog Devices, analog filter response](https://www.analog.com/media/en/training-seminars/design-handbooks/P2%20Ch5_final_PtA.pdf) · www.analog.com

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
