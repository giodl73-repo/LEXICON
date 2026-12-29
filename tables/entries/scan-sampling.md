# Image sampling and original page size

Status: candidate anchor entry

## Orientation

Image sampling relates the captured pixel dimensions to the size of the original area. A resolution tag can change without adding captured detail. A crop can change the represented area as well as the pixel count.

**How many pixels represent an inch of the original page?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `capture-area` | What part of the original was measured? | physical extent along the sampled axis |
| `capture-grid` | How many samples cover that area? | pixels along the same axis |
| `sampling-density` | How many samples represent one unit of length? | pixels per original inch |
| `capture-evidence` | Can the native grid be distinguished from resampling? | documentation of source capture |
| `sampling-audit` | How many sampled pages meet the agreed density? | share passing the capture check |

## Root factorization

```text
scan-sampling
  := physical extent along the sampled axis
   x pixels along the same axis
   x pixels per original inch
   x documentation of source capture
   x share passing the capture check
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Sampling density and resolved detail | both concern small features | Check the native pixel count and a separate detail target. |

## Dependencies and stopping boundary

Surrogate fidelity also depends on focus, lighting and processing. A high pixel count alone cannot establish legibility.

## Selection procedure

**Worked example** · A 10-inch page spans 4,000 captured pixels. A delivery file expands it to 8,000.

The original sampling was 400 pixels per inch. Interpolation changed the grid supplied to the viewer.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Resolution tag | Reconcile the original area with the actual capture. |

## Failure signs

An enlarged derivative is counted as a higher resolution capture.

## Cross-references

- [Access copy and preservation surrogate](preservation-surrogate.md)
- [Error, Bias, Accuracy, Trueness, Precision, Resolution, and Calibration](measurement-quality.md)
- [Quantity Value, Numerical Value, Unit, Dimension, and Conversion](quantity-value-unit-conversion.md)
- [OCR accuracy and the unit of error](ocr-accuracy.md)

## Sources and provenance

- [Image sampling rate, FADGI](https://www.digitizationguidelines.gov/term.php?term=samplingrateimage) · www.digitizationguidelines.gov
- [Pixels per inch, FADGI](https://www.digitizationguidelines.gov/term.php?term=PPI) · www.digitizationguidelines.gov
- [Technical guidelines for digitizing cultural heritage materials, FADGI](https://www.digitizationguidelines.gov/guidelines/FADGI_Still_Image-Tech_Guidelines_2010-08-24.pdf#page=31) · www.digitizationguidelines.gov

The example is synthetic. The choice of distinctions and their application are editorial.
