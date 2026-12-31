# Economic order quantity and the size of a replenishment

Status: candidate anchor entry

## Orientation

In the basic model, annual ordering cost is demand divided by lot size times cost per order. Average cycle stock is half the lot size with constant demand and instantaneous replenishment. Multiply it by annual holding cost per unit. The minimizing lot size is the square root of twice annual demand times ordering cost divided by that holding cost.

**How many units should we buy at a time when ordering and holding both cost money?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `annual-demand` | How many units leave stock per year? | steady demand assumption |
| `order-setup-cost` | What cost recurs once per order? | fixed order cost |
| `holding-charge` | What does keeping one unit cost for the same period? | annual carrying cost |
| `cycle-stock` | What average inventory arises from the order size? | sawtooth average |
| `lot-optimum` | Which lot size minimizes these modeled costs? | economic order quantity |

## Root factorization

```text
economic-order-quantity
  := steady demand assumption
   x fixed order cost
   x annual carrying cost
   x sawtooth average
   x economic order quantity
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Lot size and reorder point | a replenishment decision | Choose quantity from cost and operational constraints. Choose timing from demand during lead time and the desired buffer. |

## Dependencies and stopping boundary

Discounts, capacity limits, replenishment over time and uncertain demand change the model. Test feasible pack sizes around the mathematical optimum.

## Selection procedure

**Worked example** · Annual demand is 1,000 units. Ordering costs 10 per order and holding costs 2 per unit per year in the same currency.

The square root of 10,000 is 100 units. Ten orders cost 100 per year and average cycle stock of 50 also costs 100 per year.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Reorder checklist | Keep the annual holding charge and cost per order on compatible time bases. |

## Failure signs

A buyer inserts a monthly carrying charge into an annual formula and orders far too much.

## Cross-references

- [Supply-chain lead time and buffer](lead-time-buffer.md)
- [Cost, Price, Value, Utility, and Return](cost-price-value-return.md)
- [Operational Resource, Capacity, Demand, and Allocation](operational-resource-capacity-demand.md)
- [Unit fill, complete orders and on-time delivery](order-fill-rate.md)

## Sources and provenance

- [Inventory control models, economic order quantity](https://faculty.fortlewis.edu/huggins_e/inventory.pdf) · faculty.fortlewis.edu
- [MIT, manufacturing systems and inventory](https://live.ocw.mit.edu/courses/2-854-introduction-to-manufacturing-systems-fall-2016/6c8fec8f99bcf7059b73b82e96d43901_MIT2_854F16_Inventory.pdf) · live.ocw.mit.edu

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
