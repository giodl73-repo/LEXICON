# Produce grades and lot acceptance

Status: candidate anchor entry

## Orientation

A produce grade can specify fruit attributes and rules for evaluating a lot. A sample can contain defects within an allowed tolerance. The intended use, standard, sampling method and any separate limits govern acceptance.

**Can a lot qualify when some individual fruit have defects?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `grade-specification` | Which standard applies to the offered lot? | use, variety and quality requirements |
| `defect-category` | How is each defect classified? | type and severity of departure |
| `inspection-sample` | Which fruit form the basis of inspection? | units selected from the offered lot |
| `lot-tolerance` | What departures does this rule allow? | permitted proportions by category |
| `lot-disposition` | Does the lot meet every required limit? | decision under the applicable sampling rule |

## Root factorization

```text
produce-lot-grade
  := use, variety and quality requirements
   x type and severity of departure
   x units selected from the offered lot
   x permitted proportions by category
   x decision under the applicable sampling rule
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| A defective apple and a rejected lot | a documented defect | Apply the relevant lot tolerances and check whether a stricter category limit governs. |

## Dependencies and stopping boundary

A general tolerance gives an allowable departure. Lot grading ties several defect definitions to a particular sample and disposition rule.

## Selection procedure

**Worked example** · A training standard permits five blemished fruit in a sample of 100 but no severe bruises. Four fruit are blemished and one of those has a severe bruise.

The total stays within five. The severe category prevents acceptance under this exercise.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Inspection summary | Retain counts by category and the governing lot rule. |

## Failure signs

Passing the overall defect limit is treated as passing each category limit.

## Cross-references

- [Evaluation Measure, Scale, Criterion, and Score](evaluation-measure-scale-criterion.md)
- [Population, Sample, Estimand, Estimate, and Generalization](sampling-generalization.md)
- [Marketable yield and harvested area](marketable-yield.md)

## Sources and provenance

- [USDA, United States standards for grades of apples](https://www.ams.usda.gov/sites/default/files/media/Apple_Standards.pdf#page=8) · www.ams.usda.gov
- [Apples for Processing Grade Standards — Agricultural Marketing Service](https://www.ams.usda.gov/grades-standards/apples-processing-grade-standards) · www.ams.usda.gov

The example is synthetic. The choice of distinctions and their application are editorial.
