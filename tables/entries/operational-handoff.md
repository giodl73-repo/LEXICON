# Operational handoffs and responsibility for pending work

Status: candidate anchor entry

## Orientation

A handoff can transfer information, responsibility or both. Identify the outgoing and receiving roles, the live work and the point at which the receiver accepts it under the operating rule. Preserve unresolved questions and the next action.

**When did responsibility for an unfinished task pass to the next person?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `outgoing-owner` | Who holds the work before transfer? | role currently responsible for the task |
| `incoming-owner` | Who is meant to take it next? | role expected to continue the task |
| `handoff-content` | What must travel with the task? | state, outstanding action and supporting information |
| `handoff-acceptance` | How does the receiving role acknowledge responsibility? | event making the transfer effective |
| `residual-responsibility` | Which matters remain with the original role? | obligation retained after transfer |

## Root factorization

```text
operational-handoff
  := role currently responsible for the task
   x role expected to continue the task
   x state, outstanding action and supporting information
   x event making the transfer effective
   x obligation retained after transfer
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Notification and handoff | communication at a change of shift | Check what action transfers responsibility under the local rule. |

## Dependencies and stopping boundary

A message can deliver information without altering responsibility. This entry follows ownership across a transition. An accepted handoff still leaves the task to be performed.

## Selection procedure

**Worked example** · A desk clerk leaves a note that a seat must be rebooked. The next clerk acknowledges the pending action and takes charge.

Record acceptance separately from eventual rebooking under a rule requiring explicit acknowledgment.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Shift log | Write the pending action and the receiving person's acceptance against the same request. |

## Failure signs

An automated delivery receipt is substituted for the next shift's acceptance of responsibility.

## Cross-references

- [Organization, Position, Role, Competency, Responsibility, Authority, and Accountability](organization-role-authority.md)
- [Interaction, Request, Response, Acknowledgment, Notification, and Correlation](interaction-request-response-correlation.md)
- [Coordinated Work: Plan, Task, Milestone, Workflow, Coordination, and Recovery](coordinated-work.md)
- [Process conformance and observed event sequences](process-conformance.md)

## Sources and provenance

- [Health and Safety Executive, shift handover](https://www.hse.gov.uk/Humanfactors/topics/shift-handover.htm) · www.hse.gov.uk
- [Human factors conference proceedings, maintaining continuity between shifts](https://libraryonline.erau.edu/online-full-text/human-factors-in-aviation-maintenance/proceedings/Meeting12.pdf#page=178) · libraryonline.erau.edu
- [Carnegie Mellon, shift change and handoffs in operations](https://hcii.cmu.edu/mhci/capstone/2010/nasa/files/NASA-SpringReport-Web.pdf#page=17) · hcii.cmu.edu

The example is synthetic. The choice of distinctions and their application are editorial.
