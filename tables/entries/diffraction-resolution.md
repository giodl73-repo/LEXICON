# Diffraction and resolving two points

Status: candidate anchor entry

## Orientation

A finite aperture spreads light from a point into a diffraction pattern. For an ideal circular opening, the Rayleigh separation in radians is about 1.22 times wavelength divided by aperture diameter. Longer wavelengths broaden the pattern. Increasing diameter narrows it. Real instruments also contend with sampling, motion and aberration.

**Why can a perfectly focused instrument merge two distant objects?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `point-spread` | What image does one unresolved source produce? | diffraction pattern |
| `clear-aperture` | What diameter limits the beam? | effective circular opening |
| `imaging-wavelength` | Which wavelength enters the comparison? | light scale |
| `angular-resolution` | What angular spacing meets the selected criterion? | Rayleigh separation |
| `competing-blur` | What else could merge the two sources? | other limits to resolution |

## Root factorization

```text
diffraction-resolution
  := diffraction pattern
   x effective circular opening
   x light scale
   x Rayleigh separation
   x other limits to resolution
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Magnification and resolution | an observer tries to see detail | Enlarge a blurred pair. The display can grow without recovering either peak. |

## Dependencies and stopping boundary

The Rayleigh criterion is a conventional limit under specific source and aperture assumptions. It does not cover every imaging or estimation task.

## Selection procedure

**Worked example** · A telescope has a 0.10-meter circular aperture and uses light of wavelength 500 nanometers.

The estimate is 0.0000061 radians. Doubling the diameter halves that angle if diffraction still dominates. Doubling display size alone does not.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Magnification table | Predict which change reduces the ideal angular blur and by what factor. |

## Failure signs

A buyer assumes twice as many display pixels must separate a diffraction-limited pair.

## Cross-references

- [Depth of field and acceptable sharpness](depth-of-field.md)
- [Periodic and Wave Quantity](periodic-wave-quantity.md)
- [Image sampling and original page size](scan-sampling.md)
- [Real and virtual images in a thin lens](real-virtual-image.md)

## Sources and provenance

- [OpenStax, circular apertures and resolution](https://openstax.org/books/university-physics-volume-3/pages/4-5-circular-apertures-and-resolution) · openstax.org
- [LibreTexts, circular apertures and resolution](https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_%28OpenStax%29/University_Physics_III_-_Optics_and_Modern_Physics_%28OpenStax%29/04%3A_Diffraction/4.06%3A_Circular_Apertures_and_Resolution) · phys.libretexts.org

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
