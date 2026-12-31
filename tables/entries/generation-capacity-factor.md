# Capacity factor and time at rated output

Status: candidate anchor entry

## Orientation

Capacity factor compares energy actually generated with the energy the selected capacity would produce over all hours in the period. It can change because of resource conditions, outages or dispatch. It does not simply measure hours during which the generator ran.

**What share of the reference production did the generator deliver?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `period-generation` | What generation entered the numerator? | energy produced within the accounting interval |
| `capacity-reference` | Which capacity defines full output? | rated or specified capacity on a consistent basis |
| `capacity-hours` | How much energy represents full use over that period? | capacity integrated over the eligible period |
| `generation-capacity-factor` | What fraction of the reference energy was delivered? | actual generation over reference production |
| `operating-time-share` | For how much of the interval was output positive? | fraction of time producing any output |

## Root factorization

```text
generation-capacity-factor
  := energy produced within the accounting interval
   x rated or specified capacity on a consistent basis
   x capacity integrated over the eligible period
   x actual generation over reference production
   x fraction of time producing any output
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| A low capacity factor and frequent stoppage | production below a full-output benchmark | Inspect the power profile to distinguish continuous partial output from intermittent full output. |

## Dependencies and stopping boundary

Utilization describes a general relationship. Capacity factor uses an energy integral over a defined interval. Availability and conversion efficiency require different denominators.

## Selection procedure

**Worked example** · A two megawatt generator produces ten megawatt-hours over ten hours. It delivers one megawatt each hour.

Capacity factor is ten over twenty, or 50 percent. It operated for the entire interval.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Generation profile | State capacity basis and every hour in the reference period. |

## Failure signs

Hours without production are removed from the denominator of a full-period capacity factor.

## Cross-references

- [Operational Resource, Capacity, Demand, and Allocation](operational-resource-capacity-demand.md)
- [Electrical Quantity](electrical-quantity.md)
- [Nameplate and seasonal generating capability](seasonal-generating-capacity.md)

## Sources and provenance

- [EIA, capacity factor](https://www.eia.gov/tools/glossary/index.php?id=Capacity_factor) · www.eia.gov
- [EIA, generation capacity and electricity generation](https://www.eia.gov/tools/FAQs/faq.php?id=101&t=3) · www.eia.gov
- [EIA, electricity production from a power plant](https://www.eia.gov/tools/faqs/faq.php?id=104) · www.eia.gov

The example is synthetic. The choice of distinctions and their application are editorial.
