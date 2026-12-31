# Whole-life cost and the period of comparison

Status: candidate anchor entry

## Orientation

A whole-life comparison holds the service requirement and study period fixed while following costs beyond acquisition. Maintenance timing, replacements, remaining value and the treatment of money over time can reverse a ranking by purchase price.

**Which future expenses belong alongside the purchase price?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `costed-service` | Would both options provide the same service? | equivalent output required of each option |
| `cost-study-period` | How many years enter each option? | common duration from a common origin |
| `cost-stream` | When would each expense fall due? | dated outlays for operation and replacement |
| `discount-convention` | Are prices and discount assumptions consistent? | basis for expressing values at one date |
| `residual-credit` | What unused service or disposal value remains? | value remaining at the end of the study |

## Root factorization

```text
whole-life-cost
  := equivalent output required of each option
   x common duration from a common origin
   x dated outlays for operation and replacement
   x basis for expressing values at one date
   x value remaining at the end of the study
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Acquisition price and whole-life cost | expenditure on one asset | Align the analysis periods and include each replacement and remaining value on the same monetary basis. |

## Dependencies and stopping boundary

An asset plan follows condition and intervention. A cost comparison values those interventions. An assumed life requires evidence before application to a purchase.

## Selection procedure

**Worked example** · In an undiscounted exercise, a cabinet costs 400 and 60 annually for five years. Another costs 550 and 20 annually. Neither has a remaining credit.

The totals are 700 and 650. This ordering depends on the five-year horizon and the stated convention.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Purchasing estimate | State the service, time horizon and monetary convention on the same sheet. |

## Failure signs

One option receives a replacement charge after the other option's study has ended.

## Cross-references

- [Asset life cycles and preservation alternatives](asset-life-cycle-plan.md)
- [Cost, Price, Value, Utility, and Return](cost-price-value-return.md)
- [Operational Resource, Capacity, Demand, and Allocation](operational-resource-capacity-demand.md)
- [Tender award criteria and scoring weights](tender-award-criteria.md)

## Sources and provenance

- [NIST Handbook 135, Life Cycle Costing Manual](https://nvlpubs.nist.gov/nistpubs/hb/2025/NIST.HB.135e2025.pdf#page=43) · nvlpubs.nist.gov
- [US Department of Energy, guidance on life-cycle cost analysis](https://www.energy.gov/sites/prod/files/2013/10/f3/lcc_guide_05.pdf#page=12) · www.energy.gov
- [EU public procurement directive 2014/24, award criteria and life-cycle costing](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX%3A02014L0024-20240101) · eur-lex.europa.eu

The example is synthetic. The choice of distinctions and their application are editorial.
