# Administrative response clocks and suspended time

Status: candidate anchor entry

## Orientation

A response rule can specify a start condition, a calendar and a limited suspension for clarification. Raw time since arrival and time charged to the office then answer different questions.

**Which intervals count toward an administrative response deadline?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `clock-commencement` | When does chargeable time begin? | event activating the response period |
| `administrative-calendar` | Do holidays and weekends enter? | counting convention for included days |
| `clock-suspension` | Which request authorizes a pause? | recognized event interrupting the count |
| `clock-restart` | When does counting resume? | event ending the interruption |
| `elapsed-charge` | What duration enters the deadline test? | time left after permitted exclusions |

## Root factorization

```text
administrative-clock
  := event activating the response period
   x counting convention for included days
   x recognized event interrupting the count
   x event ending the interruption
   x time left after permitted exclusions
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Pause and extension | extra elapsed time before disposition | Determine whether the count stopped or the allowed quantity increased. |

## Dependencies and stopping boundary

Timestamp semantics identifies an event. The procedure decides what that event does to the clock. Actual rules for notice and exclusion vary by office.

## Selection procedure

**Worked example** · A fictional office takes 16 calendar days. The rule stops the count for the three days spent awaiting a requested plan.

Charge 13 days under that rule and keep the client's full 16 days visible.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Intake journal | Reconstruct charged time beside elapsed time and record the basis for every deduction. |

## Failure signs

All intervals labeled internal review are deducted without authority.

## Cross-references

- [Instant, Duration, Interval, Deadline, and Schedule](temporal-organization.md)
- [Event time, record time and time-zone offset](timestamp-semantics.md)
- [Waiting time and the care clock](care-waiting-time.md)
- [Pending inventory and overdue case backlog](case-backlog.md)

## Sources and provenance

- [Office of Information Policy, limits on pausing the response clock](https://www.justice.gov/oip/blog/foia-post-2008-oip-guidance-new-limitations-tolling-foias-response-time) · www.justice.gov
- [Agency Resource for Reviewing Raw Data](https://www.justice.gov/oip/media/1370606/dl?inline=#page=3) · www.justice.gov
- [Guideline on Service and Digital](https://www.canada.ca/en/government/system/digital-government/guideline-service-digital.html) · www.canada.ca

The example is synthetic. The choice of distinctions and their application are editorial.
