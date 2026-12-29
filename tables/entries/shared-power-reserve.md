# Reserve power and overlapping commitments

Status: candidate anchor entry

## Orientation

An operating reserve is capability held for a specified need under a response and duration rule. Several services can list the same backup resource. A simultaneous call requires a joint account of deliverable output, earlier commitments and the time it can persist.

**How much reserve remains when two services claim it at once?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `reserve-capability` | How much additional power is available? | available increment above assigned output |
| `reserve-response-time` | When can the reserve begin to contribute? | delay before the required output is available |
| `shared-reserve-claim` | Which promises overlap on one reserve? | commitments drawing from the same resource |
| `reserve-endurance` | How long can the increment persist at the required level? | time the extra output can be maintained |
| `residual-reserve` | What remains for another service? | available increment after overlapping commitments |

## Root factorization

```text
shared-power-reserve
  := available increment above assigned output
   x delay before the required output is available
   x commitments drawing from the same resource
   x time the extra output can be maintained
   x available increment after overlapping commitments
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Two backup promises and two independent reserves | a reserve listed beside each service | Trace both entries to their physical resource and combine simultaneous calls only once per resource. |

## Dependencies and stopping boundary

Network redundancy concerns alternative paths or components. A reserve account asks whether the same available capability has been promised more than once across overlapping service intervals.

## Selection procedure

**Worked example** · A 60 kilowatt reserve is listed against two services requiring 35 kilowatts each during the same hour.

The combined call is 70 kilowatts. The ten kilowatt gap exists even though each service fits alone.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Continuity plan | List the resource identifier, overlapping commitments and duration beside each promise. |

## Failure signs

Two entries for one shared reserve are summed as independent capacity.

## Cross-references

- [Infrastructure service and asset condition](infrastructure-service.md)
- [Operational Resource, Capacity, Demand, and Allocation](operational-resource-capacity-demand.md)
- [Coincident and separate demand peaks](coincident-peak.md)

## Sources and provenance

- [EIA, operating reserve margin](https://www.eia.gov/tools/glossary/index.php?id=reserve_margin) · www.eia.gov
- [EIA, electricity market assumptions](https://www.eia.gov/outlooks/aeo/assumptions/pdf/EMM_Assumptions.pdf#page=22) · www.eia.gov
- [NERC, long-term reliability assessment](https://www.nerc.com/globalassets/our-work/assessments/nerc_ltra_2025.pdf) · www.nerc.com

The example is synthetic. The choice of distinctions and their application are editorial.
