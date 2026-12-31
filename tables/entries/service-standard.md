# Service standard and attainment target

Status: candidate anchor entry

## Orientation

A service standard describes the experience a client can expect under stated conditions. A performance target can specify how often that standard should be met. The resulting attainment rate summarizes a set of eligible cases.

**How often must a service meet the promised processing time?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `service-promise` | What action does the promise cover? | defined service under normal conditions |
| `standard-endpoint` | Does the organization promise a reply or a resolution? | event that completes the promised action |
| `standard-limit` | When is a qualifying case late? | allowed duration per qualifying request |
| `attainment-population` | Which requests qualify for the statistic? | requests entering the performance calculation |
| `attainment-target` | How often should the promise be met? | required proportion within the limit |

## Root factorization

```text
service-standard
  := defined service under normal conditions
   x event that completes the promised action
   x allowed duration per qualifying request
   x requests entering the performance calculation
   x required proportion within the limit
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Case timeliness and target attainment | application of a service commitment | Classify cases against the limit first, then divide timely cases by all qualifying cases. |

## Dependencies and stopping boundary

Evaluation criteria specify a test. This entry separates the client-level service from the aggregate commitment. Individual remedies require separate terms.

## Selection procedure

**Worked example** · An office promises ten-day replies with a target of 90 percent. Of 50 comparable requests, 44 receive a timely reply.

The attainment rate is 88 percent. It falls two percentage points short.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Performance dashboard | Locate both the time allowance and the share of clients it is intended to cover. |

## Failure signs

A low average time is offered as evidence that nearly everyone met the limit.

## Cross-references

- [Evaluation Measure, Scale, Criterion, and Score](evaluation-measure-scale-criterion.md)
- [Program effectiveness and efficiency](program-effectiveness-efficiency.md)
- [Public Policy, Program, Service, Regulation, and Implementation](public-policy-program-service-regulation-implementation.md)
- [Administrative response clocks and suspended time](administrative-clock.md)

## Sources and provenance

- [Guideline on Service and Digital](https://www.canada.ca/en/government/system/digital-government/guideline-service-digital.html) · www.canada.ca
- [Audit of staffing service delivery – Health Canada](https://www.canada.ca/en/health-canada/corporate/transparency/corporate-management-reporting/internal-audits/staffing-service-delivery-march-2021.html) · www.canada.ca

The example is synthetic. The choice of distinctions and their application are editorial.
