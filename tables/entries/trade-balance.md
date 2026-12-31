# Trade balance, exports and imports

Status: candidate anchor entry

## Orientation

A trade balance subtracts imports from exports for a defined period and set of transactions. A goods balance differs from one including services. The current account also includes income and transfers under its accounting conventions. A balance reports net flows and can conceal large changes in both directions.

**What is the difference between exports and imports on the stated coverage?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `trade-coverage` | Are goods and services both included? | products and transactions inside the account |
| `export-flow` | Which transactions enter exports? | value supplied to the rest of the world under the convention |
| `import-flow` | Which transactions enter imports? | value obtained from the rest of the world under the convention |
| `trade-valuation` | Do units, timing and valuation agree? | basis and period of the two flow values |
| `external-trade-balance` | Is there a surplus, deficit or balance? | exports minus imports for the stated scope |

## Root factorization

```text
trade-balance
  := products and transactions inside the account
   x value supplied to the rest of the world under the convention
   x value obtained from the rest of the world under the convention
   x basis and period of the two flow values
   x exports minus imports for the stated scope
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Trade balance and current account | net measures of transactions with the rest of the world | Check whether income and transfer flows have been added to trade. |

## Dependencies and stopping boundary

A stock-flow balance supplies an accounting structure. This entry identifies the specific external flows being compared. The sign alone supplies no judgment about welfare or competitiveness.

## Selection procedure

**Worked example** · An economy exports goods worth 80 and imports 100. It exports services worth 40 and imports 10 in the same units and year.

Goods show a deficit of 20 and services a surplus of 30. Together the trade balance is positive 10.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Trade release | Compute goods and services balances separately and reconcile the combined total. |

## Failure signs

A goods deficit is described as the entire external balance without examining services or income.

## Cross-references

- [Market, Competition, Production, Labor, Capital, and Finance](market-competition-production-labor-capital-finance.md)
- [Stock, Flow, Accumulation, Balance, and Conservation](stock-flow-balance.md)
- [Cost, Price, Value, Utility, and Return](cost-price-value-return.md)
- [Market concentration and the distribution of shares](market-concentration.md)

## Sources and provenance

- [BEA, international trade in goods and services](https://www.bea.gov/node/6176) · www.bea.gov
- [IMF, current account deficits](https://www.imf.org/en/publications/fandd/issues/series/back-to-basics/current-account-deficits) · www.imf.org

The example is synthetic. The choice of distinctions and their application are editorial.
