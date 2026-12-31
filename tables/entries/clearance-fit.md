# Clearance fits and mating dimensions

Status: candidate anchor entry

## Orientation

Clearance concerns the difference between internal and external sizes. A measured pair gives one difference. A statement about all permitted pairs also needs the extremes allowed for each part. The comparison here assumes simple circular sizes.

**Will every allowed pair have space between the mating parts?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `mating-surfaces` | Which two sizes enter the fit? | specified internal and external features |
| `pair-clearance` | How much space does one pair have? | difference of two measured diameters |
| `tightest-pair` | What happens with the smallest opening and largest insert? | least possible clearance |
| `loosest-pair` | What happens with the largest opening and smallest insert? | greatest possible clearance |
| `fit-population` | Which pairs must satisfy the claim? | range of permitted combinations |

## Root factorization

```text
clearance-fit
  := specified internal and external features
   x difference of two measured diameters
   x least possible clearance
   x greatest possible clearance
   x range of permitted combinations
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Trial fit and limit fit | a pin sits in an opening | Compare both extremes of the specified ranges before generalizing from one pair. |

## Dependencies and stopping boundary

A prototype tests one choice. The simple size comparison leaves shape, alignment and behavior under load open.

## Selection procedure

**Worked example** · A model permits holes from 20.1 to 20.3 mm and pins from 19.9 to 20.0 mm.

The tightest pair leaves 0.1 mm diametral clearance. The loosest leaves 0.4 mm.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Assembly drawing | Expose the extreme pairs hidden by nominal sizes. |

## Failure signs

A freely moving sample is offered as proof that every allowed pair fits.

## Cross-references

- [Design prototype and critique](design-prototype.md)
- [Requirement, Specification, Verification, and Validation](requirement-specification-verification-validation.md)
- [Elastic modulus and specimen stiffness](elastic-modulus.md)
- [Dimensional tolerances and permissible variation](dimensional-tolerance.md)

## Sources and provenance

- [ISO 286-1, basis of tolerances, deviations and fits](https://www.iso.org/standard/45975.html) · www.iso.org
- [ISO 286-2, tables of tolerance classes and deviations](https://www.iso.org/obp/ui/?_escaped_fragment_=iso%3Astd%3A54915%3Aen) · www.iso.org
- [Dimensioning and Tolerancing - ASME](https://www.asme.org/codes-standards/find-codes-standards/y14-5-dimensioning-tolerancing) · www.asme.org

The example is synthetic. The choice of distinctions and their application are editorial.
