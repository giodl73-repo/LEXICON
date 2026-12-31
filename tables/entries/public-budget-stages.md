# Public spending authority, commitments and outlays

Status: candidate anchor entry

## Orientation

In a staged public budget, authority to incur obligations, binding commitments and payments can occur in different periods. A proposal can precede all three. A spending claim needs an identified stage and compatible accounting period.

**How far has an announced budget progressed toward actual payment?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `budget-proposal` | What amount was proposed? | amount requested before approval |
| `spending-authority` | What authority has actually been granted? | approved scope for financial commitments |
| `budget-obligation` | Which commitments have been incurred? | recorded commitment creating a payment responsibility |
| `cash-outlay` | How much has been disbursed? | payment made against an obligation |
| `unliquidated-commitment` | What committed amount remains outstanding? | obligation remaining to be paid under the account |

## Root factorization

```text
public-budget-stages
  := amount requested before approval
   x approved scope for financial commitments
   x recorded commitment creating a payment responsibility
   x payment made against an obligation
   x obligation remaining to be paid under the account
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Committing funds and paying them | an amount assigned to a project | Match obligation entries with payment records and distinguish their dates. |

## Dependencies and stopping boundary

Public finance incidence asks who bears a cost or receives a benefit. Budget execution distinguishes stages in institutional accounts and does not by itself show the final beneficiary.

## Selection procedure

**Worked example** · A fictional office receives authority for 100 units, commits 75 and pays 30 against those commitments, with no other changes.

Under this ledger 45 committed units remain unpaid and 25 authorized units remain uncommitted. Label both figures by stage.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Grant announcement | Separate the authority, commitment and cash dates. |

## Failure signs

An announcement of available funds becomes a report of cash already delivered.

## Cross-references

- [Public finance incidence](public-finance-incidence.md)
- [Operational Resource, Capacity, Demand, and Allocation](operational-resource-capacity-demand.md)
- [Reserved decisions and delegated implementation](reserved-decisions.md)

## Sources and provenance

- [GAO, terms used in a budget proposal](https://www.gao.gov/blog/trying-understand-presidents-budget-proposal-our-budget-glossary-can-help) · www.gao.gov
- [GAO, tracking commitments and payments](https://www.gao.gov/assets/gao-23-106318.pdf#page=9) · www.gao.gov

The example is synthetic. The choice of distinctions and their application are editorial.
