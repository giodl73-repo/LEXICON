# Peak reduction, load shifting and energy savings

Status: candidate anchor entry

## Orientation

Load shifting changes when electricity is used. A reduction during one interval may be followed or preceded by an increase elsewhere. Energy savings compare totals over a sufficiently broad period under a stated baseline. The peak can also move to a different hour.

**Did peak demand fall because energy use moved to another hour?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `original-load-profile` | Where did the initial peak occur? | power over time before the change |
| `target-peak-reduction` | How far did load fall during the target period? | change within the designated peak window |
| `displaced-consumption` | Which other hours gained demand? | use moved into other intervals |
| `rebound-load` | How much demand returned after the event? | additional demand following the reduction |
| `net-energy-change` | What remains after offsetting increases are included? | difference in integrated energy over the full comparison |

## Root factorization

```text
load-shifting
  := power over time before the change
   x change within the designated peak window
   x use moved into other intervals
   x additional demand following the reduction
   x difference in integrated energy over the full comparison
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| A smaller peak and less energy | a lower reading during selected hours | Sum energy over the full comparison and inspect any new peak outside the original interval. |

## Dependencies and stopping boundary

Power describes the instantaneous rate. Load shifting depends on the arrangement of that rate over time and whether service was postponed, avoided or changed.

## Selection procedure

**Worked example** · A workshop reduces use by 20 kilowatt-hours at noon and adds 18 in the evening. The other hours are unchanged.

The target period falls by twenty while the day falls by two kilowatt-hours. Compare peak power separately.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Peak management chart | Include the hours before and after the event with the daily total. |

## Failure signs

The entire event-period reduction is reported as energy saved for the day.

## Cross-references

- [Electrical Quantity](electrical-quantity.md)
- [Energy service and conversion loss](energy-service.md)
- [Demand response and baseline load](demand-response-baseline.md)

## Sources and provenance

- [US Department of Energy, coordinating energy efficiency and demand response](https://www.energy.gov/sites/default/files/2023-10/napee-ee_and_dr_1.pdf#page=32) · www.energy.gov
- [US Department of Energy, demand response in industrial facilities](https://betterbuildingssolutioncenter.energy.gov/sites/default/files/attachments/Demand%20Response%20in%20Industrial%20Facilities_Final.pdf#page=18) · betterbuildingssolutioncenter.energy.gov

The example is synthetic. The choice of distinctions and their application are editorial.
