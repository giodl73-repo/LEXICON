# Gross domestic product and final production

Status: candidate anchor entry

## Orientation

Gross domestic product measures production within a defined economy over a period. It can be approached through final expenditures, production contributions or associated incomes under consistent accounting rules. The production route reconciles value added with the relevant taxes and subsidies on products.

**Which production is counted in the domestic total for the period?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `domestic-production-boundary` | Where does the production belong? | economic territory and producing units |
| `accounting-period-for-output` | When did this production take place? | time span in which production is recorded |
| `final-use` | Which outputs leave intermediate use? | consumption, investment or other final destination |
| `product-tax-adjustment` | What bridge is needed from value added to market prices? | taxes less subsidies needed for the valuation basis |
| `gdp-reconciliation` | Do expenditure, production and income estimates refer to compatible totals? | agreement of alternative accounts |

## Root factorization

```text
gross-domestic-product
  := economic territory and producing units
   x time span in which production is recorded
   x consumption, investment or other final destination
   x taxes less subsidies needed for the valuation basis
   x agreement of alternative accounts
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Domestic production and domestic purchases | activity involving a local buyer or seller | Identify the location of production and remove imported content where appropriate. |

## Dependencies and stopping boundary

An economy is one possible system boundary. GDP sets specific production and valuation rules for it. A total does not describe the distribution of income or well-being.

## Selection procedure

**Worked example** · A simplified economy buys a finished table for 100 made locally using imported wood worth 30. There are no other adjustments.

The domestic contribution is 70. Final expenditure of 100 less imports of 30 gives the same amount.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| National accounts note | Follow one imported input from expenditure into the adjustment for production abroad. |

## Failure signs

Imported content is counted as domestic production because the final buyer lives locally.

## Cross-references

- [Market, Competition, Production, Labor, Capital, and Finance](market-competition-production-labor-capital-finance.md)
- [Stock, Flow, Accumulation, Balance, and Conservation](stock-flow-balance.md)
- [System Composition, Architecture, Capability, Interface, and Dependency](system-composition-dependency.md)
- [Output per hour and labor productivity](output-per-hour.md)

## Sources and provenance

- [BEA, gross domestic product](https://www.bea.gov/help/glossary/gross-domestic-product-gdp) · www.bea.gov
- [BEA, gross output and value added](https://www.bea.gov/help/faq/1197) · www.bea.gov
- [Gross domestic product (GDP) by industry](https://www.bea.gov/help/glossary/gross-domestic-product-gdp-industry) · www.bea.gov

The example is synthetic. The choice of distinctions and their application are editorial.
