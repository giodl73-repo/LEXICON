# Nameplate and seasonal generating capability

Status: candidate anchor entry

## Orientation

A nameplate gives a rated output under specified conditions. A seasonal capability estimate reflects operating conditions and the selected output boundary during the relevant season. A further availability assessment is needed for a particular interval.

**Which generating capability belongs in a seasonal plan?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `generator-nameplate` | What nominal output is listed? | rated output on the equipment record |
| `seasonal-capability` | Which output applies to the season in question? | supported output under seasonal conditions |
| `net-dependable-output` | How much can the plant supply outside its boundary? | power available after the plant's own use under the stated assumptions |
| `seasonal-derating` | How much capability is lost under the changed conditions? | reduction from a stated rating or earlier capability |
| `availability-window` | When can the seasonal output be called upon? | period of documented readiness |

## Root factorization

```text
seasonal-generating-capacity
  := rated output on the equipment record
   x supported output under seasonal conditions
   x power available after the plant's own use under the stated assumptions
   x reduction from a stated rating or earlier capability
   x period of documented readiness
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| A seasonal capability and guaranteed delivery | a credible output number | Check availability during the actual service interval and distinguish planning estimates from a delivery commitment. |

## Dependencies and stopping boundary

General capacity describes an upper bound. A seasonal rating states which conditions and delivery boundary support that bound. Actual generation depends on the dispatch history.

## Selection procedure

**Worked example** · A generator lists 100 kilowatts nominal and 86 net under the summer assessment. The monthly production record is in kilowatt-hours.

Use 86 as the summer planning input where that assessment applies. Keep generated energy in a separate column.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Generator roster | Put seasonal net output and readiness dates beside the nameplate. |

## Failure signs

A nameplate total is treated as continuous net output in every season.

## Cross-references

- [Operational Resource, Capacity, Demand, and Allocation](operational-resource-capacity-demand.md)
- [Infrastructure service and asset condition](infrastructure-service.md)
- [Capacity factor and time at rated output](generation-capacity-factor.md)

## Sources and provenance

- [EIA, net summer capacity](https://www.eia.gov/tools/glossary/index.php?id=net+summer+capacity) · www.eia.gov
- [EIA, generation capacity and electricity generation](https://www.eia.gov/tools/FAQs/faq.php?id=101&t=3) · www.eia.gov

The example is synthetic. The choice of distinctions and their application are editorial.
