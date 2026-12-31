# Activity cost drivers and shared overhead

Status: candidate anchor entry

## Orientation

Group indirect costs by activity. Choose a driver related to each pool, such as number of setups. Divide the pool by total driver units and assign cost in proportion to each product’s use. Different drivers can produce different reported product costs without changing total overhead.

**Why might a small production line receive a large share of overhead?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `indirect-pool` | What costs are grouped for allocation? | activity cost pool |
| `allocation-driver` | Which measured activity explains resource use? | chosen driver |
| `driver-volume` | How many driver units share this pool? | rate denominator |
| `activity-rate` | How much overhead goes to each driver unit? | cost per activity |
| `assigned-overhead` | What share follows from this product’s activity? | cost attributed to product |

## Root factorization

```text
overhead-driver
  := activity cost pool
   x chosen driver
   x rate denominator
   x cost per activity
   x cost attributed to product
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Overhead allocation and incremental expense | each concerns a product’s cost | Ask whether the amount is spread from a common pool or actually changes if the next item is produced. |

## Dependencies and stopping boundary

A convenient driver may poorly represent resource use. An allocated amount need not be avoidable if a product is dropped.

## Selection procedure

**Worked example** · A shop spends 1,200 on setups and records twelve comparable setups. A short-run product needs five.

The rate is 100 per setup. Assign 500 to the product even if it represents a small fraction of physical output.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Unit costing sheet | Explain a change in product costs by tracking the chosen activity denominator. |

## Failure signs

A manager treats allocated rent as cash saved immediately by canceling one job.

## Cross-references

- [Cost, Price, Value, Utility, and Return](cost-price-value-return.md)
- [Operational Resource, Capacity, Demand, and Allocation](operational-resource-capacity-demand.md)
- [Whole-life cost and the period of comparison](whole-life-cost.md)
- [RACI and decisions about shared work](responsibility-matrix.md)

## Sources and provenance

- [OpenStax, activity-based product costs](https://openstax.org/books/principles-managerial-accounting/pages/6-3-calculate-activity-based-product-costs) · openstax.org
- [OpenStax, activity costing summary](https://openstax.org/books/principles-managerial-accounting/pages/6-summary) · openstax.org

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
