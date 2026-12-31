# RACI and decisions about shared work

Status: candidate anchor entry

## Orientation

A RACI matrix maps a specific task to people who perform it, are accountable for the result, are consulted before a decision or are informed afterward. A common convention names one accountable owner per task. Define the project’s use of the letters and check authority, capacity and handoff conditions separately.

**Who is expected to do the job and who answers for its completion?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `matrix-task` | Which deliverable is the row about? | bounded task |
| `responsible-actor` | Who performs the work? | execution role |
| `accountable-owner` | Who answers for this outcome under the local convention? | accountability assignment |
| `consultation-party` | Whose input is sought before action? | two-way consultation |
| `notification-party` | Who receives an update without being asked to decide? | information recipient |

## Root factorization

```text
responsibility-matrix
  := bounded task
   x execution role
   x accountability assignment
   x two-way consultation
   x information recipient
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Consulted and informed | both people hear about the task | Determine whether the process needs input before the decision or simply delivery of news afterward. |

## Dependencies and stopping boundary

An organization chart may identify authority but leave an individual task unassigned. A letter in a matrix cannot create authority that the organization has withheld.

## Selection procedure

**Worked example** · A facilities team installs a sign. The manager answers for completion. Accessibility staff review the draft and tenants receive the installation date.

Give installation and design approval separate rows if different people own them. Check that reviewers see the draft before the order is placed.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Project roster | Turn a vague shared assignment into a test of who acts and when input is needed. |

## Failure signs

Everyone receives the finished sign by email and the team records that as consultation.

## Cross-references

- [Organization, Position, Role, Competency, Responsibility, Authority, and Accountability](organization-role-authority.md)
- [Job analysis and requirements for work](job-analysis.md)
- [Operational handoffs and responsibility for pending work](operational-handoff.md)
- [Activity cost drivers and shared overhead](overhead-driver.md)

## Sources and provenance

- [California State University Channel Islands, RACI matrix](https://www.csuci.edu/office-departments/oe/documents/self-serve-raci.pdf) · www.csuci.edu
- [University of Washington, making a responsibility assignment matrix](https://it.uw.edu/wp-content/uploads/2024/06/RACI_Instructions.pdf) · it.uw.edu

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
