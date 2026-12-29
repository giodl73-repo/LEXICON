# Process conformance and observed event sequences

Status: candidate anchor entry

## Orientation

Conformance compares event records with a process model. Identify the case, map logged events to activities and check permitted order, required steps and allowed exceptions. A missing event may reflect incomplete capture rather than an omitted action.

**Does the recorded path of this case conform to the specified process?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `process-instance` | Which events belong to this case? | one execution of the modeled process |
| `activity-mapping` | What does each recorded event represent? | interpretation of log codes as model steps |
| `permitted-sequence` | Which steps must precede others? | order and alternatives allowed by the model |
| `conformance-deviation` | Where does the recorded path diverge? | difference between the observed and allowed paths |
| `event-completeness` | Could a required step be absent from the log alone? | evidence that relevant actions were captured |

## Root factorization

```text
process-conformance
  := one execution of the modeled process
   x interpretation of log codes as model steps
   x order and alternatives allowed by the model
   x difference between the observed and allowed paths
   x evidence that relevant actions were captured
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Conformance and success | judgments about a completed path | Compare execution with the model and assess the user's outcome independently. |

## Dependencies and stopping boundary

A process describes a pattern of activity. Conformance compares a particular trace to allowed behavior. A compliant trace can still deliver the wrong result.

## Selection procedure

**Worked example** · A desk procedure requires confirmation before closure. Both events appear but their timestamps show closure first.

Check event order, clock quality and any allowed exception before concluding that staff skipped a step.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Process review | Replay one case with the applicable version of the process and flag the first unexplained difference. |

## Failure signs

A checklist of event names is used to certify a process with ordering requirements.

## Cross-references

- [State, Event, Transition, Process, and Lifecycle](state-event-transition-process-lifecycle.md)
- [Requirement, Specification, Verification, and Validation](requirement-specification-verification-validation.md)
- [Coordinated Work: Plan, Task, Milestone, Workflow, Coordination, and Recovery](coordinated-work.md)
- [Service recovery and the user's outcome](service-recovery.md)

## Sources and provenance

- [Process Mining, conformance checking](https://www.processmining.org/conformance.html) · www.processmining.org
- [Conformance Checking, Foundations, Milestones and Challenges](https://upcommons.upc.edu/server/api/core/bitstreams/f44b9236-8339-485c-999e-8dddb4cbfc5e/content#page=1) · upcommons.upc.edu

The example is synthetic. The choice of distinctions and their application are editorial.
