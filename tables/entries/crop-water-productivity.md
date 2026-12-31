# Crop water productivity and accounting boundaries

Status: candidate anchor entry

## Orientation

Water productivity relates output to a defined volume such as water consumed or irrigation delivered. The output can be biomass, harvest, qualifying product or value. Both terms must refer to the same area and period.

**What amount of crop was produced per unit of water?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `productivity-output` | Which output receives credit? | mass or value of the chosen crop product |
| `water-denominator` | Which volume is charged to production? | withdrawal, delivery or consumption |
| `water-productivity-ratio` | How much product corresponds to a cubic meter? | output per stated water volume |
| `productive-interval` | Which season supplies both sides of the ratio? | period shared by output and water use |
| `productivity-tradeoff` | How did the numerator and denominator each change? | change in output and total water use |

## Root factorization

```text
crop-water-productivity
  := mass or value of the chosen crop product
   x withdrawal, delivery or consumption
   x output per stated water volume
   x period shared by output and water use
   x change in output and total water use
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Higher water productivity and lower water use | a favorable ratio | Compare total volumes alongside the output change to see whether use declined. |

## Dependencies and stopping boundary

A unit rate supplies the ratio. Crop water productivity adds a choice of crop stream and water boundary. A high value does not imply that more water remains in a basin.

## Selection procedure

**Worked example** · One field produces 600 kilograms with 300 cubic meters. Another produces 900 with 400 cubic meters on the same basis.

The ratios are 2 and 2.25 kilograms per cubic meter. The second field uses 100 more cubic meters.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Field comparison | Show absolute output and water volume beside the ratio. |

## Failure signs

A rise in output per unit of water is booked as a reduction in total withdrawal.

## Cross-references

- [Comparative Quantity](comparative-quantity.md)
- [Operational Resource, Capacity, Demand, and Allocation](operational-resource-capacity-demand.md)
- [Conveyance and application efficiency](irrigation-efficiency.md)

## Sources and provenance

- [FAO WaPOR, water productivity data](https://www.fao.org/in-action/remote-sensing-for-water-productivity/wapor-data/en) · www.fao.org
- [FAO, definitions of water use and efficiency](https://www.fao.org/4/i7959e/i7959e.pdf#page=16) · www.fao.org

The example is synthetic. The choice of distinctions and their application are editorial.
