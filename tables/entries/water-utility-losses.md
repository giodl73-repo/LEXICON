# Utility water losses and unbilled use

Status: candidate anchor entry

## Orientation

A utility balance compares system input with authorized consumption and losses. Authorized use can be unbilled. Meter and accounting errors can produce apparent losses. Physical leakage belongs to a distinct part of the balance.

**Is all water missing from the billing ledger a physical loss?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `system-water-input` | What entered during the accounting period? | volume entering the audited distribution boundary |
| `authorized-unbilled-use` | Which uses were legitimate despite no invoice? | permitted consumption without a billed sale |
| `apparent-water-loss` | What volume is explained by accounting differences or unauthorized use? | unauthorized consumption or measurement and data discrepancies |
| `real-water-loss` | What volume left through leakage or overflow? | physical escape from the distribution account |
| `nonrevenue-water` | How much input produced no billed revenue? | input less billed authorized consumption |

## Root factorization

```text
water-utility-losses
  := volume entering the audited distribution boundary
   x permitted consumption without a billed sale
   x unauthorized consumption or measurement and data discrepancies
   x physical escape from the distribution account
   x input less billed authorized consumption
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Unbilled water and physical leakage | a gap between supply and billed use | Account for authorized unbilled uses, apparent losses and measurement uncertainty before attributing the residual. |

## Dependencies and stopping boundary

A stock balance identifies an unreconciled quantity. The utility account distinguishes authorized use, commercial recording and physical losses. A residual need not locate a leak.

## Selection procedure

**Worked example** · A monthly ledger records 1,000 volume units entering, 850 billed, 50 used for authorized public purposes and 20 attributed to apparent losses. Storage is unchanged.

Nonrevenue water is 150 units. The residual for estimated real losses is 80 under this account, subject to input uncertainty.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Water audit | Separate sales, other authorized use, apparent losses and estimated real losses. |

## Failure signs

A gap between the input meter and customer billing is labeled entirely as leakage.

## Cross-references

- [Stock, Flow, Accumulation, Balance, and Conservation](stock-flow-balance.md)
- [Infrastructure service and asset condition](infrastructure-service.md)
- [Water withdrawal, return and consumption](water-withdrawal-consumption.md)

## Sources and provenance

- [EPA, water conservation and efficiency for utilities](https://www.epa.gov/sites/default/files/2016-12/documents/wc_best_practices_to_avoid_supply_expansion_2016_508.pdf#page=20) · www.epa.gov
- [EPA, accounting for water losses in distribution systems](https://www.epa.gov/sites/default/files/2015-05/documents/epa816r10019.pdf#page=27) · www.epa.gov

The example is synthetic. The choice of distinctions and their application are editorial.
