# Gross earnings, deductions and take-home pay

Status: candidate anchor entry

## Orientation

Gross earnings refer to the components of pay included before specified worker deductions. Net or take-home pay depends on the deductions and adjustments included by the source. Employer costs, household resources and a deposit into a bank account can each have a different boundary.

**Which earnings figure is being compared before and after deductions?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `gross-pay-components` | Which regular and extra payments are included? | earnings included before deductions |
| `worker-deductions` | Which deductions does this definition recognize? | amounts removed from gross pay |
| `net-earnings-basis` | How are deductions and adjustments combined? | rule for reaching the reported net amount |
| `pay-period` | When was the pay earned? | interval to which earnings relate |
| `employer-labor-cost` | Which employer contributions are outside gross earnings? | costs beyond the employee's reported pay |

## Root factorization

```text
gross-net-earnings
  := earnings included before deductions
   x amounts removed from gross pay
   x rule for reaching the reported net amount
   x interval to which earnings relate
   x costs beyond the employee's reported pay
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Net pay and cash received | amounts reaching the worker | Reconcile reimbursements and other transfers before using a deposit as a pay measure. |

## Dependencies and stopping boundary

The market entry identifies labor as an input. Earnings record remuneration under a stated boundary. Disposable resources of a household involve additional flows.

## Selection procedure

**Worked example** · A fictional payslip shows gross earnings of 500 and deductions of 70. A separate travel reimbursement of 20 is deposited with the pay.

Net earnings under the example rule are 430. The deposit is 450.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Pay statement | Reconcile the reported net to gross earnings one deduction at a time. |

## Failure signs

A reimbursement for a train ticket is counted as an increase in earnings.

## Cross-references

- [Market, Competition, Production, Labor, Capital, and Finance](market-competition-production-labor-capital-finance.md)
- [Cost, Price, Value, Utility, and Return](cost-price-value-return.md)
- [Labor status and job quality](labor-status-quality.md)
- [Hourly earnings and the denominator of time](hourly-earnings.md)

## Sources and provenance

- [UK Office for National Statistics, income and earnings explained](https://www.ons.gov.uk/employmentandlabourmarket/peopleinwork/earningsandworkinghours/methodologies/explainingincomeearningsandthegenderpaygap/pdf#page=2) · www.ons.gov.uk
- [UK Office for National Statistics, guide to income and earnings](https://www.ons.gov.uk/employmentandlabourmarket/peopleinwork/earningsandworkinghours/methodologies/aguidetosourcesofdataonearningsandincome/pdf#page=3) · www.ons.gov.uk
- [ILOSTAT, wages and working time statistics](https://ilostat.ilo.org/databases/cond/description/) · ilostat.ilo.org

The example is synthetic. The choice of distinctions and their application are editorial.
