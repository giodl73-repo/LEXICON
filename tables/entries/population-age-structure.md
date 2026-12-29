# Age structure and birth cohorts

Status: candidate anchor entry

## Orientation

Age structure divides a population by age at a particular time. A birth cohort follows individuals born within the same interval as they move through age classes. Migration, survival and measurement affect the sizes seen at successive counts.

**Are consecutive counts following the same generation?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `birth-cohort` | Which animals entered life in the specified season? | common birth interval |
| `age-class` | Which ages share a category at this date? | age boundaries at the census |
| `age-composition` | How does the population divide across ages? | shares of the population in each class |
| `cohort-progression` | Which later class could contain the original cohort? | expected movement between ages over time |
| `age-assignment-error` | How often might individuals cross a category by mistake? | uncertainty about age or birth period |

## Root factorization

```text
population-age-structure
  := common birth interval
   x age boundaries at the census
   x shares of the population in each class
   x expected movement between ages over time
   x uncertainty about age or birth period
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| A recurring age class and a cohort | a similarly labeled group in successive censuses | Advance the birth group by the elapsed interval and check the new age boundaries. |

## Dependencies and stopping boundary

Stratification compares groups. Following an age cohort also requires a calendar mapping that changes its stratum over time.

## Selection procedure

**Worked example** · A reserve counts 50 yearlings in spring and 36 yearlings the following spring.

Compare those figures as successive yearling classes. Inspect two-year-olds at the later census to follow the earlier cohort.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Annual population pyramid | Mark a birth interval across successive age bands. |

## Failure signs

A decline in yearlings between years is reported as deaths within the original group.

## Cross-references

- [Stratification and aggregation](stratification-aggregation.md)
- [Census enumeration and coverage](census-coverage.md)
- [Germination, emergence and recruitment](seedling-recruitment.md)

## Sources and provenance

- [Population Demography - Biology 2e — OpenStax](https://openstax.org/books/biology-2e/pages/45-1-population-demography) · openstax.org
- [Ch. 45 Chapter Summary - Biology 2e — OpenStax](https://openstax.org/books/biology-2e/pages/45-chapter-summary) · openstax.org

The example is synthetic. The choice of distinctions and their application are editorial.
