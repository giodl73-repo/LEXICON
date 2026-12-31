# Demand response and baseline load

Status: candidate anchor entry

## Orientation

A demand response event has an observed load and an estimate of consumption without the event. Their difference depends on the baseline days, adjustments and event window. A lower reading than yesterday can reflect a different operating schedule.

**How much load changed relative to what would otherwise have occurred?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `response-event-window` | When was the change evaluated? | interval named by the program |
| `observed-event-load` | What load was actually recorded? | metered demand in the event window |
| `baseline-load-estimate` | What would the comparison model predict in its absence? | estimated demand without the event |
| `baseline-day-selection` | Which previous observations supply comparable conditions? | history and exclusions used in the estimate |
| `estimated-load-reduction` | How much lower was demand under this baseline? | baseline less observed load for the interval |

## Root factorization

```text
demand-response-baseline
  := interval named by the program
   x metered demand in the event window
   x estimated demand without the event
   x history and exclusions used in the estimate
   x baseline less observed load for the interval
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| A day-to-day fall and an event response | lower metered demand | Compare the event reading with a justified no-event baseline under the same conditions. |

## Dependencies and stopping boundary

Counterfactual reasoning specifies the unobserved comparison. Demand response measurement adds the meter, reference days and load interval used to estimate it.

## Selection procedure

**Worked example** · A venue draws 50 kilowatts during an event and 70 the previous day. Its usual demand at this attendance level is modeled at 55.

The prior-day difference is twenty kilowatts. The modeled event difference is five, subject to baseline uncertainty.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Event report | Publish the baseline rule beside the measured trace and estimated reduction. |

## Failure signs

The full gap from yesterday is credited to the response program despite a scheduled closure.

## Cross-references

- [Counterfactual dependence](counterfactual-dependence.md)
- [Operational Resource, Capacity, Demand, and Allocation](operational-resource-capacity-demand.md)
- [Peak reduction, load shifting and energy savings](load-shifting.md)

## Sources and provenance

- [US Department of Energy, measurement and verification for demand response](https://www.energy.gov/sites/default/files/NAPDR%20M%26V.pdf#page=33) · www.energy.gov
- [Title here](https://www.energy.gov/documents/naruc-national-town-meeting-demand-response-napdr-measurement-verification-wg-july#page=14) · www.energy.gov

The example is synthetic. The choice of distinctions and their application are editorial.
