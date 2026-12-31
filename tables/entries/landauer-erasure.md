# Landauer’s bound and the energy of losing a bit

Status: candidate anchor entry

## Orientation

For an ideal reset of an unbiased, uncorrelated bit in the usual symmetric memory model coupled to a bath at absolute temperature T, the limiting heat cost is Boltzmann’s constant times T times the natural logarithm of two. Count logically irreversible erasures under those assumptions. A reversible gate or an instruction of unspecified design need not erase one such bit.

**Can an energy budget tell me how many computations are possible?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `logical-erasure` | Do two possible input states map to one standard state? | loss of logical information |
| `bit-assumption` | Are the two states equally likely without useful side information? | information removed at reset |
| `bath-temperature` | Which absolute temperature is assumed? | thermal reservoir condition |
| `erasure-floor` | What minimum heat per bit follows in this model? | thermodynamic lower bound |
| `operation-account` | How many such erasures does the operation require? | bridge to an operation count |

## Root factorization

```text
landauer-erasure
  := loss of logical information
   x information removed at reset
   x thermal reservoir condition
   x thermodynamic lower bound
   x bridge to an operation count
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Bit erasure and an instruction | a machine undergoes a state change | Inspect which distinctions are actually discarded and how many resets occur per operation. |

## Dependencies and stopping boundary

A limiting cost for erasure leaves speed, reliability, control, available free energy and cooling outside this estimate. A finite energy supply alone does not price every logical step.

## Selection procedure

**Worked example** · At 300 kelvin the ideal floor is roughly 2.87 times ten to the minus 21 joules per such bit.

If a device can dissipate one joule and every counted step resets one independent unbiased bit under these assumptions, its upper bound is about 3.5 times ten to the power 20 steps. A larger per-step cost lowers that count.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Physical limit | Identify the missing conversion between a total budget and the number of logical operations. |

## Failure signs

A writer divides a galaxy’s energy by the erasure floor and calls the quotient the number of all possible computations.

## Cross-references

- [Physical Constant](physical-constant.md)
- [Thermodynamic System, Boundary, State, Process, Phase, and Transition](thermodynamic-system-state-phase.md)
- [Information, Data, Record, Schema, Signal, and Noise](information-data-signal-noise.md)
- [Negative work during a controlled descent](controlled-descent.md)

## Sources and provenance

- [Stanford Encyclopedia of Philosophy, information processing and thermodynamic entropy](https://plato.stanford.edu/entries/information-entropy/) · plato.stanford.edu
- [Nature, experimental test of Landauer’s principle](https://www.nature.com/articles/nature10872) · www.nature.com

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
