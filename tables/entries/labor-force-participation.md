# Labor force participation and the population base

Status: candidate anchor entry

## Orientation

The participation rate divides the number employed or classified as unemployed by a defined population. Specify age, residence, institutional scope and reference period. A count of people outside the labor force belongs in the population base when they meet the coverage rule.

**What fraction of the eligible population is in the labor force?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `participation-population` | Which age and residence rules apply? | people eligible for the indicator |
| `labor-force-membership` | Which statuses enter the numerator? | employment or qualifying unemployment |
| `nonparticipation` | Who remains in the population base alone? | position outside both labor force categories |
| `participation-rate` | Which counts form the ratio? | labor force divided by eligible population |
| `participation-change` | What changed in the numerator and the base? | movement in the rate across periods |

## Root factorization

```text
labor-force-participation
  := people eligible for the indicator
   x employment or qualifying unemployment
   x position outside both labor force categories
   x labor force divided by eligible population
   x movement in the rate across periods
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Participation and employment shares | population-based ratios | Identify whether eligible unemployed people also enter the numerator. |

## Dependencies and stopping boundary

Status in employment describes a job relationship. Participation first classifies people in a defined population whether or not they hold a job. A participation rate cannot measure job quality.

## Selection procedure

**Worked example** · In a town sample of 200 eligible residents, 120 work and 20 more meet the unemployment rule.

The labor force is 140 and participation is 70 percent. The employment share is 60 percent.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Survey indicator | Reconcile the employed, unemployed and remaining eligible people to one total. |

## Failure signs

The analyst removes everyone outside the labor force from the denominator of participation.

## Cross-references

- [Labor status and job quality](labor-status-quality.md)
- [Population, Sample, Estimand, Estimate, and Generalization](sampling-generalization.md)
- [Market, Competition, Production, Labor, Capital, and Finance](market-competition-production-labor-capital-finance.md)
- [Unemployment and the search for work](unemployment-classification.md)

## Sources and provenance

- [BLS, Current Population Survey concepts and definitions](https://www.bls.gov/cps/definitions.htm) · www.bls.gov
- [ILOSTAT, labour force statistics](https://ilostat.ilo.org/databases/lfs/description/) · ilostat.ilo.org

The example is synthetic. The choice of distinctions and their application are editorial.
