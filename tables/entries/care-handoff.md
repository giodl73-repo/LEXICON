# Care referral and continuity handoff

Status: candidate anchor entry

## Orientation

A referral requests another service. A handoff transfers specified information and responsibility under a care arrangement. Sending a request, accepting a task and returning results can involve different people and distinct evidence.

**When does responsibility transfer between providers?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `referral-request` | What action is being requested? | requested service and sender |
| `referral-receipt` | Who received the request? | destination and delivery evidence |
| `responsibility-acceptance` | Who agreed to perform which part? | accepted task and accountable party |
| `handoff-communication` | Which outstanding issues traveled with the task? | information, timing and acknowledgment |
| `referral-closure` | What evidence shows the requesting team received the result? | response and local completion criterion |

## Root factorization

```text
care-handoff
  := requested service and sender
   x destination and delivery evidence
   x accepted task and accountable party
   x information, timing and acknowledgment
   x response and local completion criterion
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Message receipt and task acceptance | acknowledgment | Identify whether an acknowledgment concerns delivery or agreement to take responsibility. |

## Dependencies and stopping boundary

Care pathways describe a sequence of services. This entry examines the record of a particular transition. Formal responsibilities follow the applicable care arrangement.

## Selection procedure

**Worked example** · An inbox records a referral as delivered. The receiving service requests missing information and has yet to schedule a review.

Follow the request through the local responsibility record and any response. Leave acceptance open until the specified evidence is present.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Message log | Check where acknowledgment of responsibility and the return of results occur. |

## Failure signs

A delivery receipt closes a task that still has no accepting party.

## Cross-references

- [Care, Health Service, Provider, Recipient, Pathway, and Continuity](care-health-service-provider-recipient-pathway-continuity.md)
- [Organization, Position, Role, Competency, Responsibility, Authority, and Accountability](organization-role-authority.md)

## Sources and provenance

- [Make Referrals Easy: Tool 21 · Agency for Healthcare Research and Quality](https://www.ahrq.gov/health-literacy/improve/precautions/tool21.html) · ahrq.gov
- [Tool: Handoff · Agency for Healthcare Research and Quality](https://www.ahrq.gov/teamstepps-program/curriculum/communication/tools/handoff.html) · ahrq.gov

The example is synthetic. The comparison is an editorial application of the cited material.
