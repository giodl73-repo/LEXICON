# Why a color television can show black and white snow

In an analog color television, brightness and color information are recovered separately. With no reliable station, random electrical noise can move the brightness signal up and down. A decoder can suppress the color channel when it cannot detect a trustworthy color reference, leaving gray, white and black speckles.

## Follow the two channels

In systems such as NTSC or PAL, the decoder uses a color burst to recover a reference for chrominance. When the burst is absent or too weak, a circuit often called a color killer can turn off chrominance. Random brightness variations can still appear as snow on a receiver that leaves video enabled.

## Receiver behavior is part of the explanation

A different set may mute the whole picture, show a solid background or display a no-signal notice. A digital receiver interprets encoded data and has different failure behavior. A grayscale pattern on a working color display does not establish a fault in the display itself.

## Change one thing

A weak station still gives a recognizable gray picture before color reappears. Which stage could have changed?

The brightness path may already be recovering an image while the color decoder waits for a reliable reference. Confirm the actual receiver’s suppression behavior before assigning the cause.

## Follow the Tables

- [Information, Data, Record, Schema, Signal, and Noise](../../../../tables/entries/information-data-signal-noise.md) · `signal-to-noise-ratio`
- [Electrical Quantity](../../../../tables/entries/electrical-quantity.md) · `potential-difference`

## Sources

- [Renesas TW2965 · Decoder and color suppression in noise](https://www.renesas.com/en/document/dst/tw2965-datasheet)
- [Analog Devices · Chrominance in composite video](https://www.analog.com/en/resources/glossary/chrominance.html)
- [Analog Devices · Video basics](https://www.analog.com/en/resources/technical-articles/basics-of-analog-video.html)
