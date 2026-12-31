# Physical loss and usable output after harvest

Status: candidate anchor entry

## Orientation

Postharvest accounting follows a lot from one stage to another. A quantity may leave the lot, lose quality for a specified use, or move to a different outlet. These outcomes have different implications for physical inventory and usable supply.

**How much harvested product disappeared and how much changed use?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `harvest-intake` | How much entered the store? | lot entering storage on a stated basis |
| `physical-shrinkage` | What physical quantity is missing on a comparable basis? | decrease in measured mass after transfers |
| `quality-loss` | What no longer meets the intended use? | deterioration relative to a use requirement |
| `product-diversion` | Which quantity remains available for another purpose? | portion reassigned to another outlet |
| `usable-recovery` | What fraction of intake still qualifies for the named use? | accepted output relative to starting quantity |

## Root factorization

```text
postharvest-loss
  := lot entering storage on a stated basis
   x decrease in measured mass after transfers
   x deterioration relative to a use requirement
   x portion reassigned to another outlet
   x accepted output relative to starting quantity
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Missing inventory and rejected produce | less product sent to a buyer | Weigh what remains and reconcile other outlets before assigning a physical loss. |

## Dependencies and stopping boundary

A stock balance tests where quantities went. Postharvest loss also asks whether remaining product retains its intended use and which stages count.

## Selection procedure

**Worked example** · Of 100 kilograms stored, 92 remain on the same basis. A buyer accepts 80 and 12 go to a processor.

The physical difference is eight kilograms. Twenty kilograms left the original sales stream, including the twelve reassigned.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Store reconciliation | Record physical disappearance, rejection and reassignment separately. |

## Failure signs

A buyer's rejection is counted a second time when the same fruit moves to processing.

## Cross-references

- [Stock, Flow, Accumulation, Balance, and Conservation](stock-flow-balance.md)
- [Agricultural rotation and diversification](crop-diversification.md)
- [Produce grades and lot acceptance](produce-lot-grade.md)

## Sources and provenance

- [Agricultural engineering in development - Post-harvest losses](https://www.fao.org/4/T0522E/T0522E04.htm) · www.fao.org
- [CHAPTER 2 - POST-HARVEST SYSTEM AND FOOD LOSSES](https://www.fao.org/4/ac301e/AC301e03.htm) · www.fao.org

The example is synthetic. The choice of distinctions and their application are editorial.
