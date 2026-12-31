# Customer interruption frequency and duration

Status: candidate anchor entry

## Orientation

A distribution event can interrupt many customers for different lengths of time. Frequency counts customer interruptions per customer served. Duration totals customer minutes interrupted per customer served. A further ratio can describe minutes per interruption. The event inclusion rules matter throughout.

**Do fewer outages mean customers spent less time without service?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `outage-event-count` | How many reported events occurred? | distinct incidents in the system log |
| `customer-interruption` | How many interruptions did customers experience? | interrupted service counted for each affected customer |
| `customer-minutes-interrupted` | How much customer time was lost? | sum of each interruption duration over affected customers |
| `system-average-interruption-frequency` | How often was the average customer interrupted? | customer interruptions divided by customers served |
| `system-average-interruption-duration` | How much interrupted time accrued per customer served? | interrupted minutes divided by customers served |

## Root factorization

```text
interruption-indices
  := distinct incidents in the system log
   x interrupted service counted for each affected customer
   x sum of each interruption duration over affected customers
   x customer interruptions divided by customers served
   x interrupted minutes divided by customers served
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Fewer events and fewer customer minutes | a favorable count in the outage report | Weight each interruption by people affected and time without service, then compare on a common customer base. |

## Dependencies and stopping boundary

Reliability concerns continuity of function. Customer indices specify the counting unit and weighting of interruptions. They may conceal large differences among individual customers.

## Selection procedure

**Worked example** · An event affects 20 of 100 customers for 30 minutes. A later event affects ten for 60 minutes.

Each contributes 600 customer minutes or six minutes per customer served. Their frequency contributions differ.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Outage headline | State the customer base and event exclusions with frequency and duration. |

## Failure signs

A lower count of incidents is treated as a shorter outage for every customer.

## Cross-references

- [Reliability, Availability, Maintainability, Resilience, and Recovery](dependability-reliability-availability-resilience.md)
- [Fault, Defect, Error, Failure, Incident, and Outage](fault-defect-error-failure-incident-outage.md)
- [Process, outcome and balancing measures in care](balancing-measure.md)

## Sources and provenance

- [EIA, distribution reliability by state and major event treatment](https://www.eia.gov/electricity/Annual/table.php?t=epa_11_03.html) · www.eia.gov
- [EIA, information about unplanned outages](https://www.eia.gov/Tools/faqs/faq.php?id=1194&t=6) · www.eia.gov

The example is synthetic. The choice of distinctions and their application are editorial.
