# Round-trip efficiency of energy storage

Status: candidate anchor entry

## Orientation

Round-trip efficiency compares energy recovered with energy supplied across a defined storage boundary. Comparing like initial and final stored states prevents drawing down an existing inventory from masquerading as high efficiency. Auxiliary loads can change the result.

**How much of the charging energy came back through the delivery meter?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `charge-energy` | How much electricity entered during charging? | energy entering at the agreed meter |
| `discharge-energy` | What usable energy returned? | energy delivered back across the boundary |
| `storage-cycle-closure` | Did the store finish at its starting state? | difference between starting and ending inventory |
| `storage-auxiliary-use` | Which support loads are inside the boundary? | energy for supporting equipment |
| `round-trip-efficiency` | What share came back over the comparable cycle? | recovered energy divided by charging energy |

## Root factorization

```text
storage-round-trip-efficiency
  := energy entering at the agreed meter
   x energy delivered back across the boundary
   x difference between starting and ending inventory
   x energy for supporting equipment
   x recovered energy divided by charging energy
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| A high discharge total and high round-trip efficiency | substantial delivered energy | Check for energy carried into the period and any change in the store before forming a ratio. |

## Dependencies and stopping boundary

Conversion loss relates inputs and outputs. A storage cycle additionally has a changing inventory that can shift energy across reporting periods.

## Selection procedure

**Worked example** · A store receives 100 kilowatt-hours and returns 85 while ending at the starting charge. Both meters include the agreed auxiliaries.

Report 85 percent for that cycle and boundary. Check for different conditions before comparing another cycle.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Battery performance sheet | Pair charge and discharge meters with the opening and closing state. |

## Failure signs

A store finishes nearly empty and its entire output is credited to this period's charging.

## Cross-references

- [Energy service and conversion loss](energy-service.md)
- [Stock, Flow, Accumulation, Balance, and Conservation](stock-flow-balance.md)
- [Storage power, usable energy and discharge duration](storage-discharge-duration.md)

## Sources and provenance

- [EIA, round-trip efficiency in electricity storage](https://www.eia.gov/todayinEnergy/detail.php?id=46756) · www.eia.gov
- [US Department of Energy, evaluating battery storage performance](https://www.energy.gov/sites/default/files/2024-01/bess-evaluation-method.pdf#page=15) · www.energy.gov

The example is synthetic. The choice of distinctions and their application are editorial.
