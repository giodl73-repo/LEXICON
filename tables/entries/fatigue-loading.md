# Cyclic loading and fatigue damage

Status: candidate anchor entry

## Orientation

Fatigue concerns damage associated with repeated loading. Stress range, cycle count, sequence and local detail can matter even when maximum stress stays similar. A crack seen at one inspection alone seldom establishes its origin.

**What does the peak load leave out of a fatigue history?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `cyclic-stress-range` | How far does stress swing during each cycle? | difference between upper and lower stresses in a cycle |
| `cycle-count` | How often was each range repeated? | number of repetitions by range |
| `fatigue-detail` | Where might local stresses differ from the nominal record? | geometry and local concentration under repeated loading |
| `fatigue-initiation` | What evidence constrains when the crack began? | onset of a crack under a loading history |
| `fatigue-propagation` | How did crack extent change with repeated exposure? | growth over subsequent cycles |

## Root factorization

```text
fatigue-loading
  := difference between upper and lower stresses in a cycle
   x number of repetitions by range
   x geometry and local concentration under repeated loading
   x onset of a crack under a loading history
   x growth over subsequent cycles
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| A single large load and many smaller cycles | damage at a loaded detail | Inspect the sequence of loads and evidence of progression across inspections. Keep exceptional events in view. |

## Dependencies and stopping boundary

An inspection trend records changes in condition. A fatigue account couples that change to a repeated loading history and a particular detail. Other mechanisms may coexist.

## Selection procedure

**Worked example** · Two test records share a peak of 90 stress units. One cycles between 80 and 90, the other between 10 and 90.

The ranges are ten and eighty units. Compare the counts and relevant specimen details before interpreting the difference.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Peak-load summary | Retain stress ranges and repeated exposures alongside exceptional events. |

## Failure signs

A peak below an earlier recorded maximum is treated as excluding fatigue.

## Cross-references

- [Matter and Load Measure](matter-load-measure.md)
- [Maintenance interval and intervention threshold](maintenance-threshold.md)
- [Yield strength and ultimate tensile strength](yield-and-ultimate-strength.md)

## Sources and provenance

- [FHWA, refined analysis in bridge design and evaluation](https://www.fhwa.dot.gov/bridge/pubs/hif18046.pdf#page=143) · www.fhwa.dot.gov
- [FHWA, highway bridge superstructure reference manual](https://www.fhwa.dot.gov/bridge/pubs/nhi15047.pdf?os=os#page=29) · www.fhwa.dot.gov

The example is synthetic. The choice of distinctions and their application are editorial.
