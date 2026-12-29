# Purchasing power parities across economies

Status: candidate anchor entry

## Orientation

Purchasing power parities are conversion rates designed to account for price level differences across economies. The comparison depends on the aggregate, reference period and direction of quotation. A market exchange rate serves a different purpose.

**Which currency conversion compares the volume of goods and services across places?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `parity-aggregate` | Is this parity for consumption, GDP or another aggregate? | group of goods and services being compared |
| `comparable-items` | Which differences in quality or specification matter? | goods and services matched across places |
| `parity-reference` | What is the reference for the rate? | comparison economy or common unit |
| `parity-quotation` | How many local currency units correspond to one comparison unit? | direction in which the conversion is stated |
| `volume-comparison` | What quantity comparison does the result support? | relation of expenditures after parity conversion |

## Root factorization

```text
purchasing-power-parity
  := group of goods and services being compared
   x goods and services matched across places
   x comparison economy or common unit
   x direction in which the conversion is stated
   x relation of expenditures after parity conversion
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Market exchange and purchasing power parity | rates connecting currencies | Determine whether the task concerns exchanging money or comparing purchase volumes on a common price basis. |

## Dependencies and stopping boundary

Conversion factors connect representations. A purchasing power parity is an estimated economic comparison for a specified aggregate. It cannot predict a transaction rate.

## Selection procedure

**Worked example** · A teaching table gives two local currency units per common consumption unit. A household spends 300 local units.

Divide by two for 150 common units under this comparison. This is no offer to exchange currency.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| International table | Check the unit in the column heading before multiplying or dividing. |

## Failure signs

The analyst applies an economy-wide parity to a specific shopping list without checking its scope.

## Cross-references

- [Cost, Price, Value, Utility, and Return](cost-price-value-return.md)
- [Quantity Value, Numerical Value, Unit, Dimension, and Conversion](quantity-value-unit-conversion.md)
- [Comparative Quantity](comparative-quantity.md)
- [Consumer prices, baskets and expenditure weights](consumer-price-basket.md)

## Sources and provenance

- [OECD, purchasing power parities](https://www.oecd.org/en/data/indicators/purchasing-power-parities-ppp.html) · www.oecd.org
- [International Comparison Program (ICP) - FAQ](https://www.worldbank.org/en/programs/icp/faq) · www.worldbank.org
- [International Comparison Program (ICP) - Methodology](https://www.worldbank.org/en/programs/icp/methodology?cq_ck=1652933454521) · www.worldbank.org

The example is synthetic. The choice of distinctions and their application are editorial.
