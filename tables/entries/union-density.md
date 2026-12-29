# Union density and membership counts

Status: candidate anchor entry

## Orientation

Density relates the number of union members in a specified employment population to the size of that population. A membership register may include retired people or others outside the denominator. Align the date and remove overlap before computing a rate.

**What share of a defined workforce belongs to a union?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `union-membership` | Which form of membership qualifies? | recorded membership under the chosen definition |
| `density-population` | Which workers are in scope? | employment group supplying the denominator |
| `out-of-scope-member` | Who appears on the register but outside the workforce? | member excluded by the employment boundary |
| `multiple-affiliations` | How are overlaps across unions handled? | memberships held by one person |
| `union-density-rate` | What fraction of this workforce belongs? | distinct eligible members divided by eligible workers |

## Root factorization

```text
union-density
  := recorded membership under the chosen definition
   x employment group supplying the denominator
   x member excluded by the employment boundary
   x memberships held by one person
   x distinct eligible members divided by eligible workers
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Membership records and member count | entries in organization files | Subtract out-of-scope and overlapping records before counting people. |

## Dependencies and stopping boundary

A social group identifies an affiliation. Union density turns a specified affiliation into a population measure. It does not measure the reach of negotiated terms.

## Selection procedure

**Worked example** · There are 32 current members among 80 employees, with two of those members also on another union roll.

Use 32 distinct people and report 40 percent under a person-based definition.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Membership return | Match the register to the workforce at the reference date. |

## Failure signs

Retirees remain in the numerator of a measure defined for current employees.

## Cross-references

- [Labor status and job quality](labor-status-quality.md)
- [Person, Individual, Social Actor, Group, Community, and Society](person-individual-social-actor-group-community-society.md)
- [Population, Sample, Estimand, Estimate, and Generalization](sampling-generalization.md)
- [Collective bargaining coverage](collective-bargaining-coverage.md)

## Sources and provenance

- [ILOSTAT, industrial relations indicators](https://ilostat.ilo.org/databases/irdata/description/) · ilostat.ilo.org
- [OECD, union membership and bargaining coverage](https://www.oecd.org/en/publications/membership-of-unions-and-employers-organisations-and-bargaining-coverage_fe47107c-en/full-report.html) · www.oecd.org
- [OECD and AIAS, ICTWSS codebook](https://www.oecd.org/content/dam/oecd/en/data/datasets/oecd-aias-ictwss/OECD-AIAS-ICTWSS-v2-Codebook.pdf#page=22) · www.oecd.org

The example is synthetic. The choice of distinctions and their application are editorial.
