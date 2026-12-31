# Capacity bottleneck and queue

Status: candidate anchor entry

## Orientation

A bottleneck constrains sustained throughput under a given mix of work. A queue records unfinished demand waiting at a stage. A temporary surge can create the longest visible queue at a stage with ample long-run capacity.

**Which resource limits service under the actual flow?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `arrival-process` | When does work enter the stage? | jobs per period and variability |
| `service-capacity` | How much work can the stage process while supplied? | completion rate under specified staffing |
| `waiting-backlog` | How much work has yet to enter service? | jobs waiting at a time |
| `throughput-constraint` | Which stage limits sustainable output? | limiting stage and workload mix |
| `queue-discipline` | Which waiting job is served next? | priority and ordering rules |

## Root factorization

```text
bottleneck-queue
  := jobs per period and variability
   x completion rate under specified staffing
   x jobs waiting at a time
   x limiting stage and workload mix
   x priority and ordering rules
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Backlog and bottleneck | work accumulates | Track arrivals and completions over a common interval and check downstream blocking. |

## Dependencies and stopping boundary

Capacity describes a resource and stock-flow reasoning tracks accumulation. This entry identifies a limiting stage within a route and distinguishes it from short-lived queues.

## Selection procedure

**Worked example** · A desk handles 30 applications per hour and a review team handles 20. A bus releases 25 applicants at once. The first visible line is at the desk.

Under continuous demand with one visit per stage, review limits sustained output to 20 per hour. Revisit that conclusion if some applications bypass review.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Queue photograph | Compare the sustained rates and routing that can generate the observed waiting line. |

## Failure signs

The longest line at one moment automatically identifies the slowest stage.

## Cross-references

- [Operational Resource, Capacity, Demand, and Allocation](operational-resource-capacity-demand.md)
- [Stock, Flow, Accumulation, Balance, and Conservation](stock-flow-balance.md)

## Sources and provenance

- [MIT, Introduction to Manufacturing Systems, Markov processes and queues](https://ocw.mit.edu/courses/2-854-introduction-to-manufacturing-systems-fall-2016/5d3e9532c2ff6e156d48e41f9bd9576f_MIT2_854F16_Queueing.pdf#page=61) · ocw.mit.edu
- [MIT, Introduction to Manufacturing Systems, single-server queue](https://live.ocw.mit.edu/courses/2-854-introduction-to-manufacturing-systems-fall-2016/927056a1af54772a587fd84ad4951e71_MIT2_854F16_Mm1Queue.pdf#page=1) · live.ocw.mit.edu

The example is synthetic. The comparison is an editorial application of the cited material.
