# Gross generation and plant use

Status: candidate anchor entry

## Orientation

Gross generation measures production before subtracting electricity used by the station. Net generation removes the stated station service. The energy reaching a distant customer can differ further because of transfers and losses outside the station.

**How much electricity left the generating station after its own use?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `gross-generation` | How much energy did the generating units produce? | electrical production at the generator boundary |
| `station-service` | Which loads serve the plant itself? | electricity used in station operation |
| `net-station-generation` | How much remains at the net station boundary? | gross production less the specified station use |
| `delivery-loss` | What is lost between station and delivery point? | difference associated with transport beyond the plant |
| `meter-boundary` | Which deductions are already reflected in this reading? | location and included loads of the recorded total |

## Root factorization

```text
gross-net-generation
  := electrical production at the generator boundary
   x electricity used in station operation
   x gross production less the specified station use
   x difference associated with transport beyond the plant
   x location and included loads of the recorded total
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Net generation and end-user delivery | energy measured after a deduction | Locate the station boundary and any intervening grid segment before equating the two values. |

## Dependencies and stopping boundary

Delivered energy concerns receipt at a chosen point. Generator accounts distinguish internal station use from later system losses and exchanges.

## Selection procedure

**Worked example** · A plant produces 500 megawatt-hours, uses 20 internally and supplies a line that loses another ten before delivery.

Record 480 at the station and 470 at the receiving end under this simple account.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Generation statement | Annotate every meter with what has already been deducted. |

## Failure signs

Station use is subtracted from an already net figure.

## Cross-references

- [Electrical Quantity](electrical-quantity.md)
- [Energy service and conversion loss](energy-service.md)
- [Capacity factor and time at rated output](generation-capacity-factor.md)

## Sources and provenance

- [EIA, net generation](https://www.eia.gov/tools/glossary/index.php?id=net+generation) · www.eia.gov
- [EIA, electricity production from a power plant](https://www.eia.gov/tools/faqs/faq.php?id=104) · www.eia.gov

The example is synthetic. The choice of distinctions and their application are editorial.
