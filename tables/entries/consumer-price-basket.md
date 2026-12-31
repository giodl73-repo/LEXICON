# Consumer prices, baskets and expenditure weights

Status: candidate anchor entry

## Orientation

A consumer price index tracks price change for a defined range of consumption in a reference population. A basket summarizes the items represented. Expenditure weights determine the contribution of categories and can be updated. A household's own pattern may differ.

**Whose purchases and which weights does the price index represent?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `consumer-coverage` | Whose purchases inform the measure? | population and expenditure categories represented |
| `price-sample` | Where are prices collected? | items and outlets observed |
| `basket-weight` | How much does each category count? | relative influence of a spending category |
| `basket-revision` | Which items or weights changed? | update to the represented spending pattern |
| `price-reference-period` | Where is the reference level fixed? | period against which index values are expressed |

## Root factorization

```text
consumer-price-basket
  := population and expenditure categories represented
   x items and outlets observed
   x relative influence of a spending category
   x update to the represented spending pattern
   x period against which index values are expressed
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Basket and shopping list | sets of consumer purchases | Identify the population and weights instead of substituting one household's shopping pattern. |

## Dependencies and stopping boundary

Inflation describes a change in the price level. A basket defines what the selected index follows. It does not establish each person's actual expenditure change.

## Selection procedure

**Worked example** · In a simple fixed-weight example, food has weight 0.4 and rises ten percent while other prices remain fixed.

The combined change is four percent under this calculation. A household with another food share may see a different change.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Index methods sheet | Trace a category's price change through its weight to the combined measure. |

## Failure signs

A price increase for one item is quoted as the change for the whole basket.

## Cross-references

- [Cost, Price, Value, Utility, and Return](cost-price-value-return.md)
- [Mean, Median, Quantile, Variance, Standard Deviation, Standard Error, and Confidence Interval](statistical-summary-interval.md)
- [Comparative Quantity](comparative-quantity.md)
- [Nominal amounts and constant-price comparisons](real-nominal-value.md)

## Sources and provenance

- [Consumer Price Index Frequently Asked Questions : U.S. Bureau of Labor Statistics](https://www.bls.gov/cpi/questions-and-answers.htm) · www.bls.gov
- [BLS, calculations using the consumer price index](https://www.bls.gov/cpi/factsheets/cpi-math-calculations.pdf#page=2) · www.bls.gov

The example is synthetic. The choice of distinctions and their application are editorial.
