# Health classification revisions and bridge coding

Status: candidate anchor entry

## Orientation

A revision can change category boundaries and rules for choosing a reported category. Bridge coding applies two systems to the same records. The resulting shift estimates a classification effect for those records, subject to the quality and scope of the exercise.

**How much of the break in a health statistic could come from recoding?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `classification-revision` | Which revision separates the two periods? | changed codes, rules or categories |
| `dual-coded-record` | What was held fixed in the recoding exercise? | one underlying record classified both ways |
| `category-redistribution` | Where did records move under the new system? | movements into and out of the target category |
| `comparability-ratio` | How large is the coding effect for this category? | new count divided by old count on common material |
| `bridge-applicability` | Which populations or years can the bridge inform? | fit of the comparison set to the time series |

## Root factorization

```text
health-classification-bridge
  := changed codes, rules or categories
   x one underlying record classified both ways
   x movements into and out of the target category
   x new count divided by old count on common material
   x fit of the comparison set to the time series
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| A change in recorded frequency and a change in classification | a step at a revision date | Apply both systems to common material before attributing the step to an underlying trend. |

## Dependencies and stopping boundary

A version identifies the applicable codebook. The bridge estimates the effect of using that version on the reported count. A coding ratio need not carry over to a different population.

## Selection procedure

**Worked example** · The same records yield 80 assignments to a category under the old rules and 100 under the new.

The comparability ratio is 1.25 on this set. Examine the records that moved before extending the estimate.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Trend chart | Mark the revision date and label any bridge estimate. |

## Failure signs

The entire step at a code change is called a change in underlying incidence.

## Cross-references

- [Identity, Namespace, Naming, Classification, and Versioning](identity-naming-classification-versioning.md)
- [Documentary version and revision lineage](document-revision-lineage.md)
- [Semantic change and shifts in usage](semantic-change.md)

## Sources and provenance

- [Comparability ratio - Health, United States](https://www.cdc.gov/nchs/hus/sources-definitions/comparability-ratio.htm) · www.cdc.gov
- [NVSS - Mortality - Historical Data - Comparability Between ICD Revisions](https://www.cdc.gov/nchs/nvss/mortality/comparability_icd.htm) · www.cdc.gov
- [ICD-10-CM — Classification of Diseases, Functioning, and Disability — CDC](https://www.cdc.gov/nchs/icd/icd-10-cm/) · www.cdc.gov

The example is synthetic. The choice of distinctions and their application are editorial.
