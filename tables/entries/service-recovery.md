# Service recovery and the user's outcome

Status: candidate anchor entry

## Orientation

Service recovery concerns the response to a failure as experienced by the person using a service. Technical restoration, a remedy for the missed result and communication with the affected user can require different actions. A restart time alone may leave the original request unresolved.

**What was restored after the failure and what still needs to be put right?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `service-failure` | What failed for this user? | difference between the promised and experienced service |
| `restored-operation` | What can the service do again? | return of service capability |
| `individual-redress` | What happened to the affected request? | action addressing the particular loss or missed outcome |
| `recovery-communication` | What was the user told? | information given to the user during or after recovery |
| `recovery-confirmation` | How was the result checked with the user? | evidence that the needed outcome was restored |

## Root factorization

```text
service-recovery
  := difference between the promised and experienced service
   x return of service capability
   x action addressing the particular loss or missed outcome
   x information given to the user during or after recovery
   x evidence that the needed outcome was restored
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Restoration and redress | responses after a disruption | Verify the shared capability separately from the disposition of each failed request. |

## Dependencies and stopping boundary

A service disruption describes lost function. Recovery includes the handling of consequences for users. A remedy does not by itself show that the cause was removed.

## Selection procedure

**Worked example** · An online booking page returns after an outage. A visitor's earlier reservation is still absent.

Check the original reservation or arrange an agreed alternative before recording the individual problem as resolved.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Complaint record | Trace a single unfulfilled request beyond the timestamp of the general restart. |

## Failure signs

The team closes every complaint when the status light turns green.

## Cross-references

- [Infrastructure service and asset condition](infrastructure-service.md)
- [Human Action Error and Recovery](human-action-error-and-recovery.md)
- [Public Policy, Program, Service, Regulation, and Implementation](public-policy-program-service-regulation-implementation.md)
- [Operational handoffs and responsibility for pending work](operational-handoff.md)

## Sources and provenance

- [The effectiveness of service recovery in a multi-industry setting](https://pure.psu.edu/en/publications/the-effectiveness-of-service-recovery-in-a-multi-industry-setting/) · pure.psu.edu
- [Shining Examples of Service When the Lights Went Out:](https://ecommons.cornell.edu/bitstreams/b3b164ab-41d0-4b5f-9ef7-7db0f7b94431/download#page=3) · ecommons.cornell.edu
- [Service management good practice](https://www.gov.uk/government/publications/public-services-network-psn-service-management-good-practice/service-management-good-practice) · www.gov.uk

The example is synthetic. The choice of distinctions and their application are editorial.
