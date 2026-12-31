# Reserved decisions and delegated implementation

Status: candidate anchor entry

## Orientation

A scheme of delegation can allocate preparation, recommendation, approval and implementation to different bodies. A reserved matter stays with a specified authority. The capacity to execute a decision need not include the power to change its terms.

**Did the committee make a decision or carry out one already reserved to the board?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `reserved-matter` | Which decisions must return to the board under this scheme? | subject kept for a named body |
| `recommendation-stage` | What action did the committee recommend? | proposal submitted for another body's decision |
| `delegated-approval` | Which approvals may the delegate give directly? | decision within the granted scope |
| `implementation-mandate` | Which approved terms may the officer put into effect? | work permitted after an earlier approval |
| `escalation-condition` | Which change would exceed the delegated scope? | boundary requiring referral back |

## Root factorization

```text
reserved-decisions
  := subject kept for a named body
   x proposal submitted for another body's decision
   x decision within the granted scope
   x work permitted after an earlier approval
   x boundary requiring referral back
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Approval and permission to implement | authority to proceed with work | Find the act that fixed the terms and compare later discretion with the reserved matters list. |

## Dependencies and stopping boundary

Administrative discretion concerns the range within a decision. A delegation schedule separates the stages and institutional holders of a particular decision.

## Selection procedure

**Worked example** · A board approves a season of events and lets a coordinator book rooms. The coordinator moves an event to a different room and proposes a new season.

Check the room change against the approved terms. A new season still requires the reserved program decision in this example.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Committee resolution | Identify who proposed, approved and may carry out the measure. |

## Failure signs

A signature on a booking form becomes evidence of authority to approve the full program.

## Cross-references

- [Organization, Position, Role, Competency, Responsibility, Authority, and Accountability](organization-role-authority.md)
- [Administrative discretion](administrative-discretion.md)
- [Quorum and voting thresholds](meeting-quorum.md)

## Sources and provenance

- [Hayle Town Council, scheme of delegation](https://www.hayletowncouncil.gov.uk/wp-content/uploads/2026/01/Scheme-of-Delegation-July-2025.pdf#page=5) · www.hayletowncouncil.gov.uk
- [Perth and Kinross Council, scheme of delegation](https://www.pkc.gov.uk/media/35467/Scheme-of-Delegation/pdf/Scheme_of_Delegation#page=4) · www.pkc.gov.uk

The example is synthetic. The choice of distinctions and their application are editorial.
