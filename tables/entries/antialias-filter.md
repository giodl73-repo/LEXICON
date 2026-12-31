# Anti-alias filtering before sampling

Status: candidate anchor entry

## Orientation

At uniform sampling intervals, different input frequencies can produce identical samples. For conventional baseband acquisition, limit input bandwidth and sample faster than twice the highest needed frequency, allowing room for filter rolloff. Attenuate unwanted frequencies before they can fold onto the desired band. A later digital filter cannot in general separate overlapping aliases.

**Why can a fast vibration appear as a slower one in a recording?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `signal-passband` | Which input frequencies should survive? | required signal band |
| `sample-clock` | How many samples per second are taken? | sampling frequency |
| `folded-frequency` | Which unsampled input could give this observed tone? | alias candidate |
| `prefilter-position` | Where is out-of-band rejection applied? | filter before the relevant sampling step |
| `rejection-test` | How much unwanted energy reaches the recorded band? | measured stopband adequacy |

## Root factorization

```text
antialias-filter
  := required signal band
   x sampling frequency
   x alias candidate
   x filter before the relevant sampling step
   x measured stopband adequacy
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Anti-alias filter and cleanup filter | each can suppress high frequencies | Locate the filter relative to the sampling step that makes the two tones coincide. |

## Dependencies and stopping boundary

A period search can expose aliases through another cadence. This engineering decision concerns preventing overlap during acquisition.

## Selection procedure

**Worked example** · A recorder samples 1,000 times per second. An unwanted 700-hertz tone can appear at 300 hertz.

A filter cutting 700 hertz after storage misses the folded component. Test a prefilter that retains 300 hertz and sufficiently rejects the 700-hertz input.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Sampler specification | Trace a false slow tone to the point where the ambiguity was introduced. |

## Failure signs

An analyst identifies a recorded peak with the only possible input frequency.

## Cross-references

- [Period aliases and the sampling window](period-alias.md)
- [Periodic and Wave Quantity](periodic-wave-quantity.md)
- [Time aggregation and observation frequency](temporal-aggregation.md)
- [Passband, stopband and a real filter’s transition](filter-response.md)

## Sources and provenance

- [NI, system identification toolkit and sampling](https://download.ni.com/pub/gdc/tut/usermanual.pdf) · download.ni.com
- [NI, anti-aliasing filters](https://www.ni.com/en/shop/data-acquisition/measurement-fundamentals/analog-fundamentals/anti-aliasing-filters-and-their-usage-explained..html) · www.ni.com

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
