# Item imputation and donor pools

Status: candidate anchor entry

## Orientation

Imputation supplies a value under an explicit procedure when an item is absent. In donor imputation a responding record supplies information for a recipient. Eligibility, matching variables and the donor pool determine which transfer is possible.

**Which observed records can supply a missing survey item?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `imputation-recipient` | Which absent value calls for an estimate? | eligible record and missing item |
| `donor-eligibility` | Which records could supply the value? | observed item and inclusion rule |
| `matching-class` | Which donors are comparable under the method? | characteristics defining a comparison group |
| `donor-reuse` | How strongly does the output rely on one record? | number of assignments per donor |
| `imputation-flag` | How can a reader recover its estimated status? | origin of the filled value |

## Root factorization

```text
survey-imputation
  := eligible record and missing item
   x observed item and inclusion rule
   x characteristics defining a comparison group
   x number of assignments per donor
   x origin of the filled value
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Imputed and reported values | a populated cell | Look for the item provenance and procedure. A filled-in estimate retains a different evidential status from a response. |

## Dependencies and stopping boundary

Missing-value codes identify the absence. This entry covers replacement under a stated survey rule. A complete file can still have uncertainty from missing responses and donor selection.

## Selection procedure

**Worked example** · Two stores omit turnover. The donor procedure matches activity and size. The only available store has the right size and a different activity.

Record the empty exact-match pool before deciding whether to broaden the match. Preserve an indicator of any imputation.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Completed questionnaire | Recover the source, eligibility and reuse of each supplied item. |

## Failure signs

A filled item is counted among direct responses when reporting participation.

## Cross-references

- [Dataset documentation and documentation scope](dataset-documentation.md)
- [Population, Sample, Estimand, Estimate, and Generalization](sampling-generalization.md)
- [Missing data codes and applicable populations](missing-data-codes.md)

## Sources and provenance

- [ASM Methodology](https://www.alpha.cms.adsd.census.gov/programs-surveys/asm/technical-documentation/methodology.html) · www.alpha.cms.adsd.census.gov
- [Nonsampling Error](https://www.census.gov/programs-surveys/sipp/methodology/nonsampling-error.html) · www.census.gov

The example is synthetic. The choice of distinctions and their application are editorial.
