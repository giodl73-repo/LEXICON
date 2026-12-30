# Input range, gain and clipped samples

Status: candidate anchor entry

## Orientation

Gain can map a small signal onto more of a converter’s usable range. An input stage or converter driven beyond its limits can return the same extreme value for several different inputs. Inspect the analog stages as well as the stored codes. Lower gain or a wider input range can trade resolution for headroom.

**Why did increasing gain flatten the tops of the pulses?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `sensor-span` | What input extremes are expected at the sensor? | source range |
| `gain-path` | Which stage multiplies or offsets the signal? | conditioning chain |
| `input-headroom` | How much margin remains before a stage saturates? | distance to limit |
| `saturated-code` | Which distinct inputs map to an extreme code? | lost amplitude information |
| `linearity-check` | Does a known larger input still give a proportional response? | dynamic range test |

## Root factorization

```text
converter-clipping
  := source range
   x conditioning chain
   x distance to limit
   x lost amplitude information
   x dynamic range test
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Clipping and coarse quantization | different inputs can share a code | Test the extremes and the middle separately. Clipping persists beyond a limiting input, while ordinary bins occupy finite intervals. |

## Dependencies and stopping boundary

A flat signal can also originate at the sensor. A code histogram alone may not locate the first saturated stage.

## Selection procedure

**Worked example** · An input reaches 0.8 volt. A gain of four would deliver 3.2 volts to a converter limited to 2 volts.

Three-volt and higher peaks cannot be resolved there. A gain of two would place this peak at 1.6 volts if the earlier stages remain linear.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Gain control | Find which part of the chain must be checked before interpreting a flat peak. |

## Failure signs

A display rescales the top code and labels the missing peak heights as recovered measurements.

## Cross-references

- [Photographic exposure and lost highlight detail](camera-exposure.md)
- [Error, Bias, Accuracy, Trueness, Precision, Resolution, and Calibration](measurement-quality.md)
- [Electrical Quantity](electrical-quantity.md)
- [Anti-alias filtering before sampling](antialias-filter.md)

## Sources and provenance

- [Analog Devices, signal conditioning and conversion](https://www.analog.com/media/en/training-seminars/design-handbooks/ADCs_for_Signal_Conditioning_chapter8.pdf) · www.analog.com
- [NI, acquisition specifications](https://www.ni.com/en/support/documentation/supplemental/19/specifications-explained--ni-dsa---sc-express-daq.html) · www.ni.com

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
