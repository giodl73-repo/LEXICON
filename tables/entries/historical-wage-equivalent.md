# Days of labor and the historical wage equivalent

Status: candidate anchor entry

## Orientation

A wage equivalent divides a price by a comparable wage rate. A working day can vary in length, pay can include goods and workers may find work irregularly. A count of paid days cannot directly measure a household's capacity to save.

**How many days of recorded pay did the tool cost?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `wage-occupation` | Whose work supplies the comparison? | worker group represented by the rate |
| `historical-day` | What counts as one paid day? | local unit of labor time |
| `wage-components` | What enters the day's reward? | cash and specified allowances |
| `workday-price` | How many paid days match the price? | ratio of cost to daily reward |
| `employment-availability` | Could that many days be worked consecutively? | seasonal or irregular access to work |

## Root factorization

```text
historical-wage-equivalent
  := worker group represented by the rate
   x local unit of labor time
   x cash and specified allowances
   x ratio of cost to daily reward
   x seasonal or irregular access to work
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Paid days and elapsed days | both express time | Check which days a worker was paid and what expenses intervened. |

## Dependencies and stopping boundary

Hours worked can clarify differences between days. The ratio still leaves household commitments open. A day's listed pay can differ from a day's take-home amount.

## Selection procedure

**Worked example** · A plane costs 18 coins. A carpenter earns 3 per paid day but works four days each week.

Six paid days match the price. Do not convert the result into a claim of saving it in six calendar days.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Wage quotation | Put a price beside a named occupation and unit of work. |

## Failure signs

A skilled worker's rate is used for every household in town.

## Cross-references

- [Hours actually worked and recorded time](hours-actually-worked.md)
- [Cost, Price, Value, Utility, and Return](cost-price-value-return.md)
- [Historical comparison and commensurability](historical-comparison.md)
- [Historical worth and the choice of equivalent](historical-worth.md)

## Sources and provenance

- [MeasuringWorth user guide](https://measuringworth.com/guide.php) · measuringworth.com
- [Measures of worth, MeasuringWorth](https://measuringworth.com/indicator.php) · measuringworth.com
- [Living in the nineteenth century, UK National Archives](https://www.nationalarchives.gov.uk/currency-converter/living-in-the-19th-century/) · www.nationalarchives.gov.uk

The example is synthetic. The choice of distinctions and their application are editorial.
