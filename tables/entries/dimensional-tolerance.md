# Dimensional tolerances and permissible variation

Status: candidate anchor entry

## Orientation

A size tolerance spans the interval between specified lower and upper limits. The nominal value need not lie at the midpoint. A tolerance width and an individual part's departure from nominal answer different questions.

**How much variation does this dimension allow?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `nominal-size` | Which value supplies the origin? | reference size for deviations |
| `lower-deviation` | How far below or above nominal is the lower limit? | signed offset of the lower bound |
| `upper-deviation` | Where does the upper limit sit? | signed offset of the upper bound |
| `tolerance-width` | How far apart are the two limits? | permitted span of sizes |
| `actual-deviation` | Where is this part relative to nominal? | departure of a measured size |

## Root factorization

```text
dimensional-tolerance
  := reference size for deviations
   x signed offset of the lower bound
   x signed offset of the upper bound
   x permitted span of sizes
   x departure of a measured size
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Tolerance and measurement uncertainty | both may be expressed as intervals | Identify whether the interval describes permitted product sizes or knowledge of a measurement. |

## Dependencies and stopping boundary

Specification supplies the bounds. A reported reading at the boundary cannot settle an acceptance rule that also depends on uncertainty.

## Selection procedure

**Worked example** · A nominal 10 mm slot allows 9.98 through 10.05 mm.

The tolerance is 0.07 mm. The two offsets are unequal.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Dimension line | Reconstruct the interval before quoting its width. |

## Failure signs

The upper deviation is doubled without checking the lower one.

## Cross-references

- [Requirement, Specification, Verification, and Validation](requirement-specification-verification-validation.md)
- [Error, Bias, Accuracy, Trueness, Precision, Resolution, and Calibration](measurement-quality.md)
- [Design prototype and critique](design-prototype.md)
- [Clearance fits and mating dimensions](clearance-fit.md)

## Sources and provenance

- [ISO 286-1, basis of tolerances, deviations and fits](https://www.iso.org/standard/45975.html) · www.iso.org
- [Dimensioning and Tolerancing - ASME](https://www.asme.org/codes-standards/find-codes-standards/y14-5-dimensioning-tolerancing) · www.asme.org
- [Engineering Drawing and Sketching, MIT](https://ocw.mit.edu/courses/2-007-design-and-manufacturing-i-spring-2009/pages/related-resources/drawing_and_sketching/) · ocw.mit.edu

The example is synthetic. The choice of distinctions and their application are editorial.
