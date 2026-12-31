# Stacks, queues and the next removal

Status: candidate anchor entry

## Orientation

A stack removes the most recently added remaining item. A queue removes the earliest remaining arrival. Write the pending sequence after each insertion and removal. A list can implement either policy depending on which end receives and which end releases items.

**Which pending item comes off first?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `push-end` | Where did the last insertion go? | end used for insertion |
| `pending-elements` | Which arrivals still await removal? | live contents |
| `stack-top` | Which remaining arrival was most recent? | last in first out |
| `queue-head` | Which remaining arrival was earliest? | first in first out |
| `empty-removal` | What does the operation do on an empty structure? | underflow behavior |

## Root factorization

```text
stack-queue-order
  := end used for insertion
   x live contents
   x last in first out
   x first in first out
   x underflow behavior
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Stack and queue | a collection waiting for removal | Insert two distinct items without a removal between them and observe which one leaves first. |

## Dependencies and stopping boundary

A service may prioritize urgent jobs. A simple queue promises arrival order only among the items it contains under its stated discipline.

## Selection procedure

**Worked example** · The editor records draw, move, tint. Undo removes tint. The next action is crop.

Undo again removes crop. A print queue receiving draw, move, tint and then crop would instead release its oldest pending job.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Data structure definition | Recover which end of a concrete list was used. |

## Failure signs

A history menu restores the first edit when the user meant to undo the last.

## Cross-references

- [Capacity bottleneck and queue](bottleneck-queue.md)
- [State, Event, Transition, Process, and Lifecycle](state-event-transition-process-lifecycle.md)
- [Coordinated Work: Plan, Task, Milestone, Workflow, Coordination, and Recovery](coordinated-work.md)
- [Tree traversal and the moment of a visit](tree-visit-order.md)

## Sources and provenance

- [OpenDSA, stacks and queues](https://opendsa-server.cs.vt.edu/ODSA/Books/ucsc/tst-101p/spring-2025/TST-101P-01/html/StackQueue.html) · opendsa-server.cs.vt.edu
- [Python, data structures](https://docs.python.org/3/tutorial/datastructures.html) · docs.python.org

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
