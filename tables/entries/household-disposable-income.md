# Household disposable income and accounting boundaries

Status: candidate anchor entry

## Orientation

Household disposable income combines defined income flows across the household and accounts for specified transfers and deductions. Statistical systems can differ in their treatment of contributions and noncash items. Identify the accounting period and definition before treating two values as comparable.

**Which resources remain after the transfers and deductions in the definition?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `income-household` | Who forms the accounting unit? | people whose resources enter the account |
| `primary-income` | Which earnings and other returns enter? | included flows before redistribution |
| `current-transfers` | Which transfers change the balance? | receipts and payments included by the measure |
| `income-deductions` | What is subtracted and at what stage? | outgoing amounts deducted by the convention |
| `disposable-balance` | What remains on the stated basis? | income after the defined adjustments |

## Root factorization

```text
household-disposable-income
  := people whose resources enter the account
   x included flows before redistribution
   x receipts and payments included by the measure
   x outgoing amounts deducted by the convention
   x income after the defined adjustments
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Disposable and discretionary income | amounts described as available | Inspect whether essential spending has already been subtracted from the income measure. |

## Dependencies and stopping boundary

A household groups people. This entry constructs a flow of resources for that group. It does not trace control of the resources by individual members.

## Selection procedure

**Worked example** · A fictional account contains earnings of 90 units, receipts of 20 and deductions of 15.

Disposable income on this rule is 95. A later rent payment belongs in a spending account.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Household account | List income components and transfers with their signs before taking a balance. |

## Failure signs

One member's take-home pay is used as the household balance despite another member's income.

## Cross-references

- [Household and dwelling](household-dwelling.md)
- [Cost, Price, Value, Utility, and Return](cost-price-value-return.md)
- [Stock, Flow, Accumulation, Balance, and Conservation](stock-flow-balance.md)
- [Equivalised income and household composition](equivalised-income.md)

## Sources and provenance

- [OECD, household disposable income](https://www.oecd.org/en/data/indicators/household-disposable-income.html) · www.oecd.org
- [UK Office for National Statistics, income and earnings explained](https://www.ons.gov.uk/employmentandlabourmarket/peopleinwork/earningsandworkinghours/methodologies/explainingincomeearningsandthegenderpaygap/pdf#page=2) · www.ons.gov.uk
- [UK Office for National Statistics, guide to income and earnings](https://www.ons.gov.uk/employmentandlabourmarket/peopleinwork/earningsandworkinghours/methodologies/aguidetosourcesofdataonearningsandincome/pdf#page=3) · www.ons.gov.uk

The example is synthetic. The choice of distinctions and their application are editorial.
