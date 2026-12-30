# Digital representation of continuous quantities

Status: candidate anchor entry

## Orientation

A digital design uses distinguishable symbols. In a common audio converter, sampling selects instants and quantization assigns an amplitude level to each reading. A code represents that level. A finite recording can describe a process that varies continuously between readings. Computing also studies continuous models and analog devices.

**Why does a digital machine handle continuous sound as discrete data?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `sample-instant` | When is the waveform read? | discrete time selection |
| `amplitude-bin` | Which interval of values shares one output level? | quantization partition |
| `digital-codeword` | Which bit pattern stands for the selected level? | symbol assignment |
| `quantization-residual` | How far is the represented level from the reading? | rounding error |
| `analog-reconstruction` | What rule supplies a curve between the stored readings? | reconstruction assumption |

## Root factorization

```text
digital-representation
  := discrete time selection
   x quantization partition
   x symbol assignment
   x rounding error
   x reconstruction assumption
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Sampling and quantization | loss of possible distinctions | Vary the number of instants while holding the amplitude levels fixed. Then reverse the test. |

## Dependencies and stopping boundary

A reporting interval groups records. A converter first decides which time and amplitude distinctions get into a record at all.

## Selection procedure

**Worked example** · A recorder keeps one sample per second and rounds each to the nearest whole unit. Two inputs give 2.1 and 2.4 at the first instant.

Both produce level 2. Doubling the number of instants alone will not distinguish their amplitudes at that instant.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Definition of digital | Locate which of two independent discretizations lost the detail. |

## Failure signs

An audio report treats every loss of quiet detail as evidence of a slow clock.

## Cross-references

- [Information, Data, Record, Schema, Signal, and Noise](information-data-signal-noise.md)
- [Time aggregation and observation frequency](temporal-aggregation.md)
- [Quantity Value, Numerical Value, Unit, Dimension, and Conversion](quantity-value-unit-conversion.md)
- [Assembly language and the instructions it denotes](assembly-instruction.md)

## Sources and provenance

- [Analog Devices, essential ADC concepts](https://ez.analog.com/cfs-file/__key/articles/8a56fb5ed0454b23996ae2e309e29f31-a-ef8121e1a1bd423fab7335f41be05ee8/2110.ADC-Basics_5F00_-Module-1-_2D00_-Essential-ADC-Concepts.pdf) · ez.analog.com
- [UC San Diego, discrete time and digital signals](https://musicweb.ucsd.edu/~trsmyth/digitalAudio171/Discrete_Time_Digital_Signa.html) · musicweb.ucsd.edu

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
