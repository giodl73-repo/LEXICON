# Unit fill, complete orders and on-time delivery

Status: candidate anchor entry

## Orientation

A unit fill rate credits quantities supplied under a stated rule, such as the first shipment. A complete-order measure credits only orders with every required line filled. An on-time-and-in-full rule also checks a promised time at a specified event. A partial shipment can score well on one measure and fail another.

**How can a warehouse ship nearly every item while missing half its orders?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `order-population` | Which customer orders enter this report? | eligible demand |
| `unit-fill` | How many requested units shipped on the stated attempt? | quantity fulfillment |
| `complete-order` | Did every required line reach its full quantity? | whole-order criterion |
| `promise-event` | Which promised date and event govern timeliness? | delivery or shipping convention |
| `short-order-impact` | How are partial shipments or later fills counted? | treatment of shortfalls |

## Root factorization

```text
order-fill-rate
  := eligible demand
   x quantity fulfillment
   x whole-order criterion
   x delivery or shipping convention
   x treatment of shortfalls
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Quantity filled and orders complete | goods reach a customer | Find one order containing a missing low-volume line. A single absent unit can fail the whole order. |

## Dependencies and stopping boundary

Shipping by a promised date and delivery by that date are different events. Verify which one the metric uses.

## Selection procedure

**Worked example** · Two orders each request 100 units. One receives all 100 at first shipment. The other receives 99.

Unit fill is 199 of 200, or 99.5 percent. Complete orders are one of two, or 50 percent, at that same event.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Warehouse dashboard | Reconcile a high unit score with a low complete-order score. |

## Failure signs

A supplier substitutes units shipped for the number of customers receiving complete orders.

## Cross-references

- [Service standard and attainment target](service-standard.md)
- [Supply-chain lead time and buffer](lead-time-buffer.md)
- [Operational Resource, Capacity, Demand, and Allocation](operational-resource-capacity-demand.md)
- [Cycle counts and the inventory cutoff](inventory-cutoff.md)

## Sources and provenance

- [Oracle, order management and shipment measures](https://docs.oracle.com/en/cloud/saas/analytics/26r4/fascm/order-management-subject-area-metric-details.html) · docs.oracle.com
- [IBM, first-ship fill rate by quantity](https://www.ibm.com/support/pages/first-ship-fill-rate-quantity) · www.ibm.com

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
