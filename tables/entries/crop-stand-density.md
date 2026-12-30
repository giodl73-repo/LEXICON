# Seeding rate and the stand that emerges

Status: candidate anchor entry

## Orientation

A planting plan starts with a target number of established plants per area and expected fractions for viable seed and establishment. A stand count measures living plants in a known area at a named stage. Convert row length and spacing to area, sample across the field and record how gaps are distributed.

**Why does the seed count on the bag differ from the plants in the field?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `stand-target` | How many established plants per area are intended? | target population density |
| `seed-viability` | What share of the lot meets the germination criterion? | seed lot evidence |
| `field-establishment` | What fraction of viable seed is expected to establish here? | field survival assumption |
| `row-sample-area` | What area does the measured row length represent? | row length times spacing |
| `living-stand` | How many established plants occupy that area at inspection? | observed stand density |

## Root factorization

```text
crop-stand-density
  := target population density
   x seed lot evidence
   x field survival assumption
   x row length times spacing
   x observed stand density
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Seeds sown and plants established | both can be counted per hectare | Follow the planted cohort through germination and emergence before treating either count as a stand. |

## Dependencies and stopping boundary

An ecological recruitment study may ask which new seedlings survive. A planting review also needs deliberate seeding density and the spatial pattern of skips.

## Selection procedure

**Worked example** · Four meters of one row represent two square meters at half-meter spacing. Forty living plants occupy that length.

The sample gives twenty plants per square meter. Repeat across representative locations and map long gaps before using the average for the field.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Seed packet | Connect a length walked along a row to an area-based count of established plants. |

## Failure signs

A grower compares plants per row meter between fields planted at different row widths.

## Cross-references

- [Germination, emergence and recruitment](seedling-recruitment.md)
- [Cropping intensity and physical land area](cropping-intensity.md)
- [Population, Sample, Estimand, Estimate, and Generalization](sampling-generalization.md)
- [Harvest loss before and after a machine pass](harvest-pass-loss.md)

## Sources and provenance

- [Minnesota Extension, seeding rates for small grains](https://extension.umn.edu/agriculture/crop-production/small-grains/seeding-rate-for-small-grains) · extension.umn.edu
- [Penn State Extension, assessing crop populations](https://extension.psu.edu/assessing-corn-and-soybean-populations-and-replanting-decisions) · extension.psu.edu

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
