# Value added across stages of production

Status: candidate anchor entry

## Orientation

Gross value added measures output less intermediate consumption for a defined producer and period under compatible valuation conventions. It can be summed across producers to track contributions without repeatedly counting intermediate products. Net measures require further treatment of capital consumption.

**How much value does this stage add after accounting for inputs it uses up?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `producer-boundary` | Which establishment or activity is included? | unit whose contribution is measured |
| `production-valuation` | How are produced goods and services valued? | basis on which output is recorded |
| `input-deduction` | Which bought-in goods and services were used up? | value of intermediate use removed |
| `gross-value-added` | What contribution remains at this stage? | output less intermediate consumption |
| `net-value-added` | What capital consumption is deducted? | contribution after consumption of fixed capital |

## Root factorization

```text
value-added
  := unit whose contribution is measured
   x basis on which output is recorded
   x value of intermediate use removed
   x output less intermediate consumption
   x contribution after consumption of fixed capital
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Revenue and value added | monetary descriptions of a producer | Reconcile sales to output and remove intermediate use before counting the contribution. |

## Dependencies and stopping boundary

Production is a broad activity. Value added isolates a stage's contribution under an account. It leaves compensation and operating surplus to a separate breakdown.

## Selection procedure

**Worked example** · A mill produces flour worth 40 with no recorded intermediate inputs. A bakery uses that flour in bread worth 90 with no other intermediate inputs.

The simplified contributions are 40 and 50. Adding sales of 40 and 90 would count the flour twice.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Production ledger | Reconcile summed contributions with the final product in a simple closed chain. |

## Failure signs

Every invoice in a supply chain is added to the value of final output.

## Cross-references

- [Market, Competition, Production, Labor, Capital, and Finance](market-competition-production-labor-capital-finance.md)
- [Stock, Flow, Accumulation, Balance, and Conservation](stock-flow-balance.md)
- [Cost, Price, Value, Utility, and Return](cost-price-value-return.md)
- [Intermediate consumption and fixed inputs](intermediate-consumption.md)

## Sources and provenance

- [BEA, gross output and value added](https://www.bea.gov/help/faq/1197) · www.bea.gov
- [BEA, value added](https://www.bea.gov/help/glossary/value-added) · www.bea.gov
- [What is industry value added?](https://www.bea.gov/help/faq/184) · www.bea.gov

The example is synthetic. The choice of distinctions and their application are editorial.
