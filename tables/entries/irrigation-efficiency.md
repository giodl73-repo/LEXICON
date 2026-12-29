# Conveyance and application efficiency

Status: candidate anchor entry

## Orientation

Conveyance compares water arriving at the field with water diverted upstream. Application compares a defined useful field amount with water applied. Different boundaries can move the apparent loss from one stage to another, and some water can return to the larger system.

**At what boundary was irrigation water counted as delivered?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `irrigation-diversion` | How much left the source? | water entering the supply network |
| `field-delivery` | How much arrived at the field? | water reaching the field boundary |
| `conveyance-efficiency` | What share survived transport under this accounting rule? | delivery divided by diversion |
| `application-efficiency` | Which part met the stated application objective? | useful field amount relative to applied water |
| `return-flow` | Where could water leaving this account reappear? | water reentering a stream or other store |

## Root factorization

```text
irrigation-efficiency
  := water entering the supply network
   x water reaching the field boundary
   x delivery divided by diversion
   x useful field amount relative to applied water
   x water reentering a stream or other store
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Field efficiency and basin savings | a smaller diversion for the same local service | Trace downstream reuse and changes in consumption before claiming a basin saving. |

## Dependencies and stopping boundary

A balance reconciles amounts at a boundary. Irrigation efficiency selects a particular delivery objective and numerator at each stage.

## Selection procedure

**Worked example** · A canal takes 100 units and delivers 80 to a field. Of those 80, 60 enter the defined useful store.

Report 80 percent conveyance, 75 percent application on this definition and 60 percent overall. Trace returns separately.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Canal ledger | Align diversion, delivery and useful storage for the same period. |

## Failure signs

Every unit outside root storage is labeled a permanent basin loss.

## Cross-references

- [Stock, Flow, Accumulation, Balance, and Conservation](stock-flow-balance.md)
- [Operational Resource, Capacity, Demand, and Allocation](operational-resource-capacity-demand.md)
- [Crop water productivity and accounting boundaries](crop-water-productivity.md)

## Sources and provenance

- [Irrigation systems, efficiencies and water losses](https://s3.wp.wsu.edu/uploads/sites/2166/2018/01/Efficiencies-and-Water-Losses-of-Irrigation-Systems.pdf#page=1) · s3.wp.wsu.edu
- [FAO AQUASTAT, irrigation water withdrawal](https://www.fao.org/aquastat/en/data-analysis/irrig-water-use/irrig-water-withdrawal/index.html) · www.fao.org
- [Utah State University, estimating consumptive use differences](https://extension.usu.edu/irrigation/files/QuantifyingDepletionIrrigation_FINAL_Barker_Yost_Bildim_UAES.pdf#page=138) · extension.usu.edu

The example is synthetic. The choice of distinctions and their application are editorial.
