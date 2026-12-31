# Infrastructure service and asset condition

Status: candidate anchor entry

## Orientation

Asset condition describes a physical component at inspection. Service describes what a network delivers to users. Linking them requires a failure mechanism, the component's role, demand and any alternate path that could carry the load.

**Which physical observations predict loss of service?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `asset-condition` | What deterioration is actually observed? | inspection finding and date |
| `functional-impairment` | Which function could the defect limit? | affected capacity or capability |
| `service-level` | What service can users obtain in this period? | performance measure at the user boundary |
| `network-redundancy` | Which functions can continue through other routes? | alternate paths and available capacity |
| `service-disruption` | Who would lose access and for how long? | affected users and duration |

## Root factorization

```text
infrastructure-service
  := inspection finding and date
   x affected capacity or capability
   x performance measure at the user boundary
   x alternate paths and available capacity
   x affected users and duration
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Poor condition and loss of service | reason to investigate | Identify the path through which the condition affects a specified service. |

## Dependencies and stopping boundary

Reliability concerns performance over time. This analysis links an inspection to users through a specific network dependency. Engineering decisions require the responsible technical authority.

## Selection procedure

**Worked example** · Two pumps have the same condition grade. One has a tested spare with adequate capacity. The other is the only pump serving its district.

Compare service during the same demand interval and state the assumptions about backup availability. Keep unobserved failure likelihood open.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Inspection sheet | Trace how a component's condition could reach a user through a service dependency. |

## Failure signs

An identical condition grade is taken to imply identical disruption across assets.

## Cross-references

- [Reliability, Availability, Maintainability, Resilience, and Recovery](dependability-reliability-availability-resilience.md)
- [System Composition, Architecture, Capability, Interface, and Dependency](system-composition-dependency.md)

## Sources and provenance

- [Transportation Asset Management Guide-A Focus on Implementation. Executive Summary](https://www.fhwa.dot.gov/asset/pubs/hif13047.pdf#page=28) · fhwa.dot.gov
- [Handbook for Including Ancillary Assets in Transportation Asset Management Programs](https://www.fhwa.dot.gov/publications/research/infrastructure/19068/19068.pdf#page=52) · fhwa.dot.gov

The example is synthetic. The comparison is an editorial application of the cited material.
