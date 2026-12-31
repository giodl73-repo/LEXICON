# Heat exchanger effectiveness and the limiting stream

Status: candidate anchor entry

## Orientation

Effectiveness compares the measured heat transfer rate with a theoretical maximum for the inlet conditions. For steady single-phase streams with roughly constant specific heats, use the smaller heat capacity rate times the inlet temperature difference as the maximum. Multiply mass flow rate by specific heat to obtain a stream’s heat capacity rate.

**How much of the available heat can the exchanger transfer?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `stream-identity` | Which two streams exchange energy? | hot and cold boundaries |
| `capacity-rate` | What heat transfer rate changes this stream by one degree? | mass flow rate times specific heat |
| `limiting-stream` | Which stream has the smaller heat capacity rate? | limiting capacity |
| `maximum-transfer` | What rate follows from that capacity and the inlet difference? | ideal upper reference |
| `exchanger-effectiveness` | What share of that reference is achieved? | actual rate divided by maximum |

## Root factorization

```text
heat-exchanger-effectiveness
  := hot and cold boundaries
   x mass flow rate times specific heat
   x limiting capacity
   x ideal upper reference
   x actual rate divided by maximum
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Temperature rise and effectiveness | a receiving stream gets warmer | Compare both stream capacities and inlet temperatures. A single outlet reading lacks the reference maximum. |

## Dependencies and stopping boundary

The simplified calculation needs appropriate flow and phase assumptions. An energy balance across both streams can reveal heat lost to the room.

## Selection procedure

**Worked example** · The two heat capacity rates are two and five kilowatts per kelvin. The inlet temperatures differ by ten kelvin. A measured twelve kilowatts is transferred.

The smaller rate sets a twenty-kilowatt maximum. Twelve divided by twenty gives effectiveness of 0.6.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Equipment rating | Identify the stream that limits the reference transfer and check units. |

## Failure signs

The larger stream capacity is used to construct a maximum that the other stream could never accept.

## Cross-references

- [Thermal Quantity](thermal-quantity.md)
- [Energy service and conversion loss](energy-service.md)
- [Stock, Flow, Accumulation, Balance, and Conservation](stock-flow-balance.md)
- [Thermal bridges and whole-wall performance](thermal-bridge.md)

## Sources and provenance

- [University of Washington, heat exchanger laboratory](https://courses.washington.edu/mengr331/lab/heatxchanger-sol_SP17_0523.pdf) · courses.washington.edu
- [Purdue, heat exchanger analysis and design](https://www.purdue.edu/freeform/me418/wp-content/uploads/sites/30/2025/10/ME-418-Lec-9-Heat-Exchanger-Analysis-and-Design-annotated.pdf) · www.purdue.edu

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
