# Paid leave, use and eligibility

Status: candidate anchor entry

## Orientation

A paid leave benefit can be available to a worker, earned over time and used during a particular period. Eligibility, accrued balances and actual use are different quantities. Paid time away can enter pay records while being excluded from actual work.

**What does the record establish about time away with pay?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `leave-eligibility` | Who can use it under this policy? | conditions for access to the benefit |
| `leave-accrual` | How much time was credited? | addition to an earned balance |
| `available-leave` | What balance could be used? | unused amount at a reference date |
| `leave-taken` | When was time away actually used? | absence recorded against the benefit |
| `leave-pay` | Which part of the time away is paid? | compensation attached to the absence |

## Root factorization

```text
paid-leave
  := conditions for access to the benefit
   x addition to an earned balance
   x unused amount at a reference date
   x absence recorded against the benefit
   x compensation attached to the absence
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Balance and use | amounts recorded in leave hours | Identify a transaction recording absence before treating a balance as hours taken. |

## Dependencies and stopping boundary

Permission explains whether absence is allowed. Paid leave accounting asks whether time was available, used and compensated under the record. An account balance alone establishes no absence.

## Selection procedure

**Worked example** · The statement opens with twelve hours, credits four and records six hours used.

The closing balance is ten hours if no other adjustments occurred. Six hours were taken.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Benefits statement | Reconcile opening balance, additions and deductions with the dated attendance log. |

## Failure signs

A credit to the balance is included in the month's total of absences.

## Cross-references

- [Labor status and job quality](labor-status-quality.md)
- [Deontic Obligation, Permission, Prohibition, Optionality, Waiver, and Exemption](deontic-obligation-permission-prohibition-optionality-waiver-exemption.md)
- [Instant, Duration, Interval, Deadline, and Schedule](temporal-organization.md)
- [Hours actually worked and recorded time](hours-actually-worked.md)

## Sources and provenance

- [BLS, National Compensation Survey glossary of employee benefits](https://www.bls.gov/ebs/publications/national-compensation-survey-glossary-of-employee-benefit-terms.htm) · www.bls.gov
- [BLS, Current Employment Statistics questions and answers](https://www.bls.gov/web/empsit/cesfaq.htm) · www.bls.gov

The example is synthetic. The choice of distinctions and their application are editorial.
