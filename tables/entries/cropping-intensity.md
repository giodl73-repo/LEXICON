# Cropping intensity and physical land area

Status: candidate anchor entry

## Orientation

A cropping intensity measure can divide the sum of crop areas harvested during a year by the physical land base. Successive crops can contribute more than once to the numerator. Intercropped area needs an explicit allocation rule to avoid duplicate credit.

**How can annual harvested area exceed the area of the farm?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `physical-crop-area` | How much land enters the denominator once? | distinct ground available under the definition |
| `harvest-cycle` | Which event counts as a separate crop cycle? | one eligible crop occupation and harvest |
| `gross-harvested-area` | How many hectare-harvests are recorded? | sum of areas credited across crop cycles |
| `annual-cropping-intensity` | How intensively was the land cropped? | harvested area relative to physical land in the year |
| `shared-area-allocation` | How is double counting within a cycle avoided? | rule for simultaneous crops and repeated picks |

## Root factorization

```text
cropping-intensity
  := distinct ground available under the definition
   x one eligible crop occupation and harvest
   x sum of areas credited across crop cycles
   x harvested area relative to physical land in the year
   x rule for simultaneous crops and repeated picks
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Double cropping and repeated picking | two harvest dates on one parcel | Check whether the second date closes a new crop occupation or continues the first. |

## Dependencies and stopping boundary

A rotation specifies a sequence of crops. Intensity sums credited areas against a fixed land base within a specified period.

## Selection procedure

**Worked example** · A farm harvests a spring crop on ten hectares and an autumn crop on six of the same hectares.

Sixteen harvested hectares over ten physical hectares gives an intensity of 160 percent for the year.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Annual land report | Give distinct hectares and harvested hectares in separate columns. |

## Failure signs

The denominator is expanded by the same second crop already credited in the numerator.

## Cross-references

- [Agricultural rotation and diversification](crop-diversification.md)
- [Geometric Measure](geometric-measure.md)
- [Intercropping and the land equivalent ratio](land-equivalent-ratio.md)

## Sources and provenance

- [FAO, agricultural land use and cropping intensity](https://www.fao.org/4/W5146E/w5146e05.htm) · www.fao.org
- [FAOSTAT, crop production, yield and harvested area](https://data.fao.org/catalog/iso/d24a448b-3b62-4c09-8c1d-4a39bb599876) · data.fao.org

The example is synthetic. The choice of distinctions and their application are editorial.
