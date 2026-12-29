# Nominal amounts and constant-price comparisons

Status: candidate anchor entry

## Orientation

A nominal amount uses prices expressed at the time of the transaction. A real comparison converts amounts to a common price basis using a relevant deflator. Identify the series, interval and reference period before interpreting changes in purchasing power.

**How much of an apparent change remains after allowing for prices?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `current-price-amount` | Which period's money amount is given? | value measured at prevailing prices |
| `deflator-choice` | Whose prices should be represented? | price series chosen for the adjustment |
| `constant-price-basis` | In which period's prices is the result expressed? | reference period for the converted value |
| `deflation-calculation` | Which index ratio converts the nominal amount? | conversion using relative index levels |
| `real-change` | How much change remains on the common basis? | difference after the price adjustment |

## Root factorization

```text
real-nominal-value
  := value measured at prevailing prices
   x price series chosen for the adjustment
   x reference period for the converted value
   x conversion using relative index levels
   x difference after the price adjustment
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Nominal growth and real growth | comparisons of amounts across periods | Express both values on one price basis before measuring the difference. |

## Dependencies and stopping boundary

A unit conversion can preserve the underlying quantity. Deflation changes the price basis of a value under an index model. Different baskets can give different answers.

## Selection procedure

**Worked example** · A grant rises from 100 to 110 while the relevant price index rises from 100 to 110.

The second grant is worth 100 in first-period prices under this index. Nominal growth is ten percent.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Time series note | Write the reference index over the current index beside the amount being converted. |

## Failure signs

A ten percent rise in a nominal amount is called a ten percent gain in purchasing power without a price comparison.

## Cross-references

- [Cost, Price, Value, Utility, and Return](cost-price-value-return.md)
- [Comparative Quantity](comparative-quantity.md)
- [Quantity Value, Numerical Value, Unit, Dimension, and Conversion](quantity-value-unit-conversion.md)
- [Purchasing power parities across economies](purchasing-power-parity.md)

## Sources and provenance

- [Income and the Consumer Price Index (CPI) : U.S. Bureau of Labor Statistics](https://www.bls.gov/cpi/factsheets/income.htm) · www.bls.gov
- [BLS, calculations using the consumer price index](https://www.bls.gov/cpi/factsheets/cpi-math-calculations.pdf#page=2) · www.bls.gov
- [Consumer Price Index Frequently Asked Questions : U.S. Bureau of Labor Statistics](https://www.bls.gov/cpi/questions-and-answers.htm) · www.bls.gov

The example is synthetic. The choice of distinctions and their application are editorial.
