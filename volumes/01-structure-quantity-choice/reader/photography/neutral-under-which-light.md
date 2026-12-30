# How auto white balance works

Auto white balance estimates the color of the light using cues such as likely neutral objects or the distribution of colors in the scene. The camera adjusts the relative strengths of the color channels so an estimated neutral looks neutral. The estimate can work well with a clear reference and fail in a scene dominated by one color.

## A white wall and blue curtains

Photograph a neutral card in the light falling on the subject. Then fill the frame with blue curtains in the same light. A system that interprets the blue as illumination may remove some of the curtains’ real color. Compare a fixed setting obtained from the card.

## Two lamps in one portrait

A window lights one cheek and a warm lamp lights the other. One set of channel gains may correct only one side. Decide which light should appear neutral, change the lighting or make separate adjustments. Preserving a warm atmosphere can itself be an artistic aim.

## Change one thing

The reference card is in sunlight and the subject is under a lamp. Is the card a good reference for that subject?

Its material can be neutral and still be under the wrong light. Move it to the subject’s position before estimating the correction.

## Follow the Tables

- [Automatic white balance and the estimate of the light](../../../../tables/entries/illuminant-estimation.md) · `neutral-anchor`
- [Automatic white balance and the estimate of the light](../../../../tables/entries/illuminant-estimation.md) · `channel-gain`
- [Automatic white balance and the estimate of the light](../../../../tables/entries/illuminant-estimation.md) · `mixed-illumination`
- [Can the gray card check the camera’s global white-balance gains?](../../../../guides/atlas/trace-the-camera-setting.md#blue-wall)

## Sources

- [Adobe, color adjustments in Camera Raw](https://helpx.adobe.com/camera-raw/desktop/using/make-color-tonal-adjustments-camera.html)
- [Cambridge in Colour, white balance](https://www.cambridgeincolour.com/tutorials/white-balance.htm)
