# Cycle counts and the inventory cutoff

Status: candidate anchor entry

## Orientation

A cycle count measures selected inventory while the ledger records movements. Fix an item, location, unit and cutoff. Freeze transactions or reconcile movements between book time and physical count time. Distinguish a timing difference from an unexplained variance before posting an adjustment.

**Can a stock discrepancy be explained by the timing of a receipt?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `count-scope` | Which item, bin and unit are being reconciled? | inventory identity |
| `book-snapshot` | What quantity was recorded at the cutoff? | ledger balance |
| `physical-count` | How many items were observed and when? | count result |
| `intervening-movement` | Which receipts or issues occurred between the readings? | cutoff reconciliation |
| `unexplained-variance` | What difference survives the movement checks? | residual discrepancy |

## Root factorization

```text
inventory-cutoff
  := inventory identity
   x ledger balance
   x count result
   x cutoff reconciliation
   x residual discrepancy
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Book variance and physical loss | a count disagrees with a ledger | Align both records to the same instant before explaining a missing unit. A late posting can create a temporary difference. |

## Dependencies and stopping boundary

An unexplained discrepancy is a reason to verify counts and movements. It does not establish theft or any particular cause.

## Selection procedure

**Worked example** · The book shows 40 cartons at noon. The team counts 45 at one. A delivery of five was shelved at twelve thirty and posted at two.

Bring the noon figure forward by five. The count then matches the adjusted ledger at one. No second addition is due when the posting appears.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Stock card | Separate movement time from posting time and prevent a duplicate correction. |

## Failure signs

An operator adjusts the ledger upward and then posts the same delayed receipt.

## Cross-references

- [Operational Resource, Capacity, Demand, and Allocation](operational-resource-capacity-demand.md)
- [Event time, record time and time-zone offset](timestamp-semantics.md)
- [Stock, Flow, Accumulation, Balance, and Conservation](stock-flow-balance.md)
- [Economic order quantity and the size of a replenishment](economic-order-quantity.md)

## Sources and provenance

- [Oracle, cycle counting](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/25c/famml/cycle-counting.html) · docs.oracle.com
- [GAO, consistent physical inventory counts](https://www.gao.gov/assets/gao-01-763g.pdf) · www.gao.gov

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
