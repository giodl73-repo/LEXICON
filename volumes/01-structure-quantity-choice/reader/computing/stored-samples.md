# Why digital data come in discrete steps

A digital computer treats a range of physical signals as one symbol so small fluctuations can leave the stored data unchanged. Discrete choices also let it copy and compare codes. A temperature can vary smoothly while its stored record uses only a finite set of readings.

## Two decisions at a sensor

A logger takes a sample each minute and rounds to a tenth of a degree. The readings 12.11 and 12.14 both become 12.1. The logger has lost a distinction even at an instant it did sample. It could also miss a brief rise between samples.

## Count the available symbols

An eight-bit field has 256 different patterns. An application might reserve one to mean a missing measurement. That leaves at most 255 distinct readings in the field. More bits can preserve more levels, while the physical sensor still limits what differences are reliable.

Computer science also studies continuous models. A discrete code for a measurement says little about whether the measured quantity has a smallest possible step.

## Change one thing

The logger now samples twice a minute. Can it tell those same two readings apart?

The amplitude bins have stayed the same. Sampling faster can reveal a short event but still stores the same rounded code for those two values.

## Follow the Tables

- [Digital representation of continuous quantities](../../../../tables/entries/digital-representation.md) · `amplitude-bin`
- [Digital representation of continuous quantities](../../../../tables/entries/digital-representation.md) · `digital-codeword`
- [Did the converter merge two readings before storage?](../../../../guides/atlas/locate-the-machine-step.md#level-tie)

## Sources

- [Analog Devices, essential ADC concepts](https://ez.analog.com/cfs-file/__key/articles/8a56fb5ed0454b23996ae2e309e29f31-a-ef8121e1a1bd423fab7335f41be05ee8/2110.ADC-Basics_5F00_-Module-1-_2D00_-Essential-ADC-Concepts.pdf)
- [UC San Diego, discrete time and digital signals](https://musicweb.ucsd.edu/~trsmyth/digitalAudio171/Discrete_Time_Digital_Signa.html)
