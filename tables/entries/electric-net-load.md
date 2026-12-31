# Net load and ramps in electricity demand

Status: candidate anchor entry

## Orientation

Net load is demand less a specified set of generation sources at each time. A ramp describes the change over a stated interval. Net load can rise rapidly while total demand is flat if the subtracted generation falls.

**How fast must the remaining supply change after selected generation is subtracted?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `underlying-load` | Which demand series supplies the starting values? | electric demand before the selected subtraction |
| `generation-offset` | Which generation is removed from the load trace? | sources already meeting part of demand |
| `residual-net-load` | What output remains for other resources? | demand remaining after the stated offsets |
| `net-load-ramp` | How quickly does the remaining requirement change? | change in residual load over elapsed time |
| `time-alignment` | Do the load and supply points refer to the same time? | common interval and clock for all traces |

## Root factorization

```text
electric-net-load
  := electric demand before the selected subtraction
   x sources already meeting part of demand
   x demand remaining after the stated offsets
   x change in residual load over elapsed time
   x common interval and clock for all traces
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| A demand ramp and a net load ramp | a rising power requirement | Plot the offset series beside total demand to determine which term changed. |

## Dependencies and stopping boundary

Demand concerns required service. Net load specifies the subset left to supply after a defined subtraction and depends on the choice of sources.

## Selection procedure

**Worked example** · Demand stays at 60 megawatts for two hours. Solar output falls from 25 to five over that interval.

Net load rises from 35 to 55 megawatts. The mean ramp is ten megawatts per hour despite constant demand.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Evening dispatch chart | Show demand, offsets and the interval for each reported ramp. |

## Failure signs

An already net demand series has the same solar output subtracted again.

## Cross-references

- [Operational Resource, Capacity, Demand, and Allocation](operational-resource-capacity-demand.md)
- [Electrical Quantity](electrical-quantity.md)
- [Coincident and separate demand peaks](coincident-peak.md)

## Sources and provenance

- [EIA, California solar generation and net load](https://www.eia.gov/todayinenergy/detail.php?id=56880&os=w) · www.eia.gov
- [EIA, changes in the shape of net load](https://www.eia.gov/TodayinEnergy/detail.php?id=19111) · www.eia.gov

The example is synthetic. The choice of distinctions and their application are editorial.
