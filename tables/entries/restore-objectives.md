# Recovery point and recovery time

Status: candidate anchor entry

## Orientation

A recovery point objective concerns the age of the state that can be recovered after disruption. A recovery time objective concerns how long restoration may take. Measure both against agreed events. A fast restart can still discard a day of work, and an up-to-date copy can take too long to load.

**Can a successful restore still miss the recovery target?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `disruption-clock` | From which event is disruption measured? | agreed starting instant |
| `recoverable-point` | Which last committed state can be restored? | recoverable history |
| `permitted-data-gap` | How much recent work may be lost? | recovery point objective |
| `restored-service` | When can the intended task resume? | usable service milestone |
| `permitted-outage` | How long may resumption take? | recovery time objective |

## Root factorization

```text
restore-objectives
  := agreed starting instant
   x recoverable history
   x recovery point objective
   x usable service milestone
   x recovery time objective
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Recovery point and recovery time | intervals surrounding a disruption | Count backward to the newest recoverable data and forward to usable service. |

## Dependencies and stopping boundary

Availability over a year cannot settle either objective for one event. Pin what counts as a usable service in a drill.

## Selection procedure

**Worked example** · At noon a catalog goes down. Staff can recover the 09:00 snapshot and resume searching at 12:20.

Compare the three-hour data gap with the allowed loss and the twenty-minute outage with the allowed interruption. One target can pass while the other fails.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Availability promise | Put each recovery interval on its own side of the incident. |

## Failure signs

A report cites a quick login screen as proof that the morning’s records survived.

## Cross-references

- [Reliability, Availability, Maintainability, Resilience, and Recovery](dependability-reliability-availability-resilience.md)
- [Requirement, Specification, Verification, and Validation](requirement-specification-verification-validation.md)
- [Operational handoffs and responsibility for pending work](operational-handoff.md)
- [Independent copies of a digital collection](independent-storage-copy.md)

## Sources and provenance

- [NIST, recovery point objective](https://csrc.nist.gov/glossary/term/recovery_point_objective) · csrc.nist.gov
- [NIST, recovery time objective](https://csrc.nist.gov/glossary/term/recovery_time_objective) · csrc.nist.gov
- [Microsoft, testing a recovery strategy](https://learn.microsoft.com/en-us/azure/well-architected/reliability/testing-strategy) · learn.microsoft.com

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
