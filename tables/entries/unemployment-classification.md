# Unemployment and the search for work

Status: candidate anchor entry

## Orientation

In a common survey route, unemployment depends on absence of employment, availability and active search during specified periods. Particular surveys allow defined exceptions, such as certain temporary layoffs. A desire to work is relevant to several categories.

**When does a person without work meet this unemployment measure?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `employment-screen` | Did any job or temporary absence count as employment? | absence of qualifying employment |
| `active-search` | Which activity meets the search rule? | actions recognized as seeking a job |
| `availability-for-work` | Was the person available under the survey definition? | period in which work could begin |
| `search-exception` | Does an exception apply to this person? | specified route without ordinary search |
| `unemployment-denominator` | Who is included beneath the unemployed count? | labor force used for the rate |

## Root factorization

```text
unemployment-classification
  := absence of qualifying employment
   x actions recognized as seeking a job
   x period in which work could begin
   x specified route without ordinary search
   x labor force used for the rate
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Joblessness and measured unemployment | people reporting no current work | Apply the employment, availability and search screens in their stated order. |

## Dependencies and stopping boundary

A job-quality profile describes conditions within work. The present classification applies to a person across jobs. A survey answer alone does not determine a right to benefits.

## Selection procedure

**Worked example** · A respondent has no job and can start this week. Reading listings is the only activity and this survey requires a direct application or equivalent contact.

Check exceptions before coding the respondent outside measured unemployment.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Interviewer guide | Place reference periods beside each question about work, search and availability. |

## Failure signs

Every person reporting zero hours is put in the unemployment numerator.

## Cross-references

- [Labor status and job quality](labor-status-quality.md)
- [Market, Competition, Production, Labor, Capital, and Finance](market-competition-production-labor-capital-finance.md)
- [Instant, Duration, Interval, Deadline, and Schedule](temporal-organization.md)
- [Labor underutilization and wider measures](labor-underutilization.md)

## Sources and provenance

- [BLS, Current Population Survey concepts and definitions](https://www.bls.gov/cps/definitions.htm) · www.bls.gov
- [BLS, Handbook of Methods, household survey concepts](https://www.bls.gov/opub/hom/cps/concepts.htm) · www.bls.gov
- [ILOSTAT, labour force statistics](https://ilostat.ilo.org/databases/lfs/description/) · ilostat.ilo.org

The example is synthetic. The choice of distinctions and their application are editorial.
