# Photon noise, read noise and camera gain

Status: candidate anchor entry

## Orientation

Detected photon counts fluctuate. Under a simple Poisson model a mean of N collected photoelectrons contributes shot noise with standard deviation equal to the square root of N electrons. Readout electronics contribute additional noise. More collected light can improve the signal relative to shot noise. Amplifying a stored value cannot collect the missing photons.

**Why can a brighter exposure look cleaner than an image brightened later?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `collected-signal` | How many photoelectrons represent the exposure? | detected signal |
| `photon-variation` | What variation arises from counting arrivals? | shot noise |
| `readout-noise` | How much variation is added in measurement? | electronic contribution |
| `signal-relative-noise` | How large is the useful signal compared with its fluctuation? | signal-to-noise ratio |
| `rendering-gain` | Which change occurred after capture? | display or processing multiplier |

## Root factorization

```text
image-sensor-noise
  := detected signal
   x shot noise
   x electronic contribution
   x signal-to-noise ratio
   x display or processing multiplier
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| More exposure and more gain | the picture can get brighter | Check whether more photons were detected or existing readings were multiplied. Real gain settings can also affect read noise. |

## Dependencies and stopping boundary

The simplified estimate assumes shot noise dominates and the sensor remains linear and unsaturated. Other noise terms can set the limit.

## Selection procedure

**Worked example** · Two unsaturated exposures of a steady patch yield mean counts of 100 and 400 electrons.

The approximate shot noise rises from 10 to 20 electrons. The signal-to-noise ratio rises from 10 to 20 as well. A fourfold display multiplier alone would leave the ratio unchanged.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Noise specification | Explain why larger absolute fluctuations can accompany a cleaner image. |

## Failure signs

A reviewer measures noise after applying different sharpening settings to the two files.

## Cross-references

- [Photographic exposure and lost highlight detail](camera-exposure.md)
- [Information, Data, Record, Schema, Signal, and Noise](information-data-signal-noise.md)
- [Error, Bias, Accuracy, Trueness, Precision, Resolution, and Calibration](measurement-quality.md)
- [Automatic white balance and the estimate of the light](illuminant-estimation.md)

## Sources and provenance

- [Cambridge in Colour, image noise](https://www.cambridgeincolour.com/tutorials/image-noise.htm) · www.cambridgeincolour.com
- [Hamamatsu, calculating signal-to-noise ratio](https://camera.hamamatsu.com/eu/en/learn/technical_information/thechnical_guide/calculating_snr.html) · camera.hamamatsu.com

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
