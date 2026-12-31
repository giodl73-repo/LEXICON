# Supply-chain lead time and buffer

Status: candidate anchor entry

## Orientation

Replenishment lead time spans a specified order event and the point at which stock becomes usable. A buffer absorbs selected variation in that interval or in demand. Its meaning depends on the service promise and the units being protected.

**What variation must a buffer absorb?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `order-release` | When does the lead time clock start? | accepted start event |
| `replenishment-lead-time` | Which transport and acceptance delays are included? | elapsed time to usable receipt |
| `lead-time-demand` | What demand can occur before stock is usable? | units required during replenishment |
| `safety-stock` | Which uncertainty is the reserve intended to cover? | allowance and target event |
| `service-measure` | Does success concern complete orders, filled units or uninterrupted periods? | ordering unit and success criterion |

## Root factorization

```text
lead-time-buffer
  := accepted start event
   x elapsed time to usable receipt
   x units required during replenishment
   x allowance and target event
   x ordering unit and success criterion
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Delivery date and availability date | receipt at a facility | Check when inspection, sorting or release makes the item usable. |

## Dependencies and stopping boundary

Stock and flow track inventory. This comparison defines the replenishment boundary and the service event before any sizing or optimization.

## Selection procedure

**Worked example** · A library receives a crate on Friday, catalogs it on Tuesday and promises copies to readers on Monday. Transit met the carrier's estimate.

Measure request-to-shelf time alongside transit time. A shipping buffer can leave processing delay uncovered.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Carrier report | Identify the delay between arrival and usable availability. |

## Failure signs

On-time delivery is treated as evidence of on-time fulfillment.

## Cross-references

- [Stock, Flow, Accumulation, Balance, and Conservation](stock-flow-balance.md)
- [Operational Resource, Capacity, Demand, and Allocation](operational-resource-capacity-demand.md)

## Sources and provenance

- [Dynamic Customer Service Levels: Evolving Safety Stock Requirements for Changing Business Needs](https://dspace.mit.edu/entities/publication/802aa57b-2708-498c-9617-c100b8796d92) · dspace.mit.edu
- [Improving Service Level through Component Inventory Management · Center for Transportation and Logistics](https://ctl.mit.edu/publications/improving-service-level-through-component-inventory-management) · ctl.mit.edu

The example is synthetic. The comparison is an editorial application of the cited material.
