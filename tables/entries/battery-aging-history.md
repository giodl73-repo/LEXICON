# Calendar aging and cycling in battery comparisons

Status: candidate anchor entry

## Orientation

A storage device can lose capacity as time passes, including periods without cycling. Cycling introduces further stresses associated with throughput, depth of discharge, rate and temperature. Distinguish a calendar-only comparison from one with repeated use. The two contributions can interact and need a model or controls to separate them.

**Does an unused battery age while it sits on a shelf?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `elapsed-storage` | For how long did the device age? | calendar exposure |
| `storage-condition` | Which temperatures and charge levels prevailed during rest? | idle history |
| `cycle-severity` | How deep and frequent were the cycles? | usage profile |
| `equivalent-throughput` | How much cumulative charge passed under the chosen convention? | normalized use |
| `aging-control` | Which matched device shows change with time alone? | calendar comparison |

## Root factorization

```text
battery-aging-history
  := calendar exposure
   x idle history
   x usage profile
   x normalized use
   x calendar comparison
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Cycle count and elapsed age | both grow during ordinary use | Look for equally old units with different throughput and comparable environments. A calendar continues when the cycle counter stops. |

## Dependencies and stopping boundary

A lifetime projection is conditional on chemistry, conditions and end criteria. Counting shallow cycles as identical to deep ones can obscure exposure.

## Selection procedure

**Worked example** · Two packs are each two years old. One ran daily and one spent the interval in a different, warmer room.

The comparison varies temperature along with use. Find a stored counterpart under matched conditions before attributing the capacity gap to cycling.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Maintenance log | Ask which source of aging the comparison can isolate. |

## Failure signs

A warehouse treats every unit without a cycle record as equivalent to a newly manufactured one.

## Cross-references

- [Asset life cycles and preservation alternatives](asset-life-cycle-plan.md)
- [Cyclic loading and fatigue damage](fatigue-loading.md)
- [Maintenance interval and intervention threshold](maintenance-threshold.md)
- [Battery charge and remaining capacity](battery-charge-health.md)

## Sources and provenance

- [Department of Energy, energy storage performance assessment](https://www.energy.gov/sites/default/files/2022-09/2022%20Grid%20Energy%20Storage%20Technology%20Cost%20and%20Performance%20Assessment.pdf) · www.energy.gov
- [System Advisor Model, battery life calculations](https://samrepo.nlr.gov/help/battery_life.html) · samrepo.nlr.gov

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
