# Equivalised income and household composition

Status: candidate anchor entry

## Orientation

Equivalisation divides household resources by a scale representing the household's size and composition. Different assumptions about sharing and needs yield different scales. A person-level distribution may assign the resulting value to each member without claiming that each receives that amount in cash.

**What adjustment makes incomes of unlike households comparable under this convention?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `equivalence-scale` | Which weights does the scale specify? | rule assigning a divisor to a household |
| `composition-weights` | How do age and household position change the weights? | contributions assigned to household members |
| `equivalent-household-size` | What divisor follows from this composition? | sum or function of the weights |
| `equivalised-amount` | What value is assigned for comparison? | income after scaling |
| `income-attribution-unit` | How many observations receive this value? | person or household represented in the distribution |

## Root factorization

```text
equivalised-income
  := rule assigning a divisor to a household
   x contributions assigned to household members
   x sum or function of the weights
   x income after scaling
   x person or household represented in the distribution
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Per capita and equivalised income | resource comparisons across households | Check whether the divisor is headcount or a scale allowing for sharing. |

## Dependencies and stopping boundary

A ratio supplies the operation. Equivalisation chooses a denominator on substantive assumptions about household needs. It does not measure actual intrahousehold allocation.

## Selection procedure

**Worked example** · Two adults have 150 units. A teaching scale gives the first adult one and the second one-half.

Dividing by 1.5 gives 100 equivalent units. Dividing by two gives 75 per person.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Survey methods note | Compute the person count and the scale value side by side. |

## Failure signs

The same cash total is divided by a weighted size in one year and headcount in another without a note.

## Cross-references

- [Household and dwelling](household-dwelling.md)
- [Comparative Quantity](comparative-quantity.md)
- [Age structure and birth cohorts](population-age-structure.md)
- [Poverty thresholds and resource comparisons](poverty-threshold.md)

## Sources and provenance

- [Eurostat, equivalised income](https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Glossary%3AEquivalised_income) · ec.europa.eu
- [Eurostat, monetary poverty](https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Glossary%3AMonetary_poverty) · ec.europa.eu

The example is synthetic. The choice of distinctions and their application are editorial.
