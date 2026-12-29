# Pending inventory and overdue case backlog

Status: candidate anchor entry

## Orientation

An inventory counts unresolved work at a cutoff. A backlog measure may restrict that inventory to items past a time allowance. The distinction matters when many newly arrived items are still within their clocks.

**Which open requests have aged into an overdue backlog?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `pending-stock` | Was the request still outstanding at cutoff? | open items at the snapshot |
| `pending-age` | How old was the open item on that day? | elapsed chargeable time through the snapshot |
| `backlog-allowance` | Which allowance governs this request? | time permitted for the case class |
| `overdue-inventory` | Which pending requests count as overdue? | open items beyond their applicable allowances |
| `backlog-reconciliation` | Can changes be explained by aging, closures and reclassification? | newly overdue items and exits |

## Root factorization

```text
case-backlog
  := open items at the snapshot
   x elapsed chargeable time through the snapshot
   x time permitted for the case class
   x open items beyond their applicable allowances
   x newly overdue items and exits
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Pending and overdue | unfinished work | Apply the correct age limit to each open item as of the same cutoff. |

## Dependencies and stopping boundary

A queue describes work awaiting service. Overdue inventory also needs the applicable clock. Some agencies use backlog for all pending work, so the glossary matters.

## Selection procedure

**Worked example** · A bureau has 48 open files at noon. Twelve exceed the local age limit and the other 36 arrived this morning.

Publish 48 pending and 12 overdue. A reduction in new arrivals would affect the two measures differently.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Pending case report | Distinguish an arrival surge from a rise in overdue cases. |

## Failure signs

A change to the reporting deadline appears as a change in productivity.

## Cross-references

- [Capacity bottleneck and queue](bottleneck-queue.md)
- [Stock, Flow, Accumulation, Balance, and Conservation](stock-flow-balance.md)
- [Instant, Duration, Interval, Deadline, and Schedule](temporal-organization.md)
- [Service standard and attainment target](service-standard.md)

## Sources and provenance

- [Office of Information Policy, guidance on backlog reduction](https://www.justice.gov/oip/oip-guidance/guidance-backlog-reduction-plans) · www.justice.gov
- [Summary of Annual FOIA Reports for Fiscal Year 2010](https://www.justice.gov/sites/default/files/oip/pages/attachments/2014/10/28/fy-2011-annual-report-summary.pdf#page=12) · www.justice.gov

The example is synthetic. The choice of distinctions and their application are editorial.
