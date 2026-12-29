# Shifts in supply and production conditions

Status: candidate anchor entry

## Orientation

A supply schedule describes amounts sellers would offer at alternative prices under specified conditions. Costs, technology or the number of sellers may change that relation. Compare offers at common prices before attributing a change to a shift.

**Would sellers offer a different quantity at the same output price?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `supply-schedule` | Which sellers, output and period are represented? | quantities offered across prices |
| `seller-price-response` | What changes if only the output price changes? | movement along a given supply relation |
| `supply-determinant` | Which production or market condition changed? | condition affecting the relation |
| `constant-price-supply-comparison` | How do quantities differ at that price? | offers at equal prices before and after a change |
| `supply-direction` | Is more or less offered at the comparison price? | direction of the change in offers |

## Root factorization

```text
supply-shift
  := quantities offered across prices
   x movement along a given supply relation
   x condition affecting the relation
   x offers at equal prices before and after a change
   x direction of the change in offers
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Capacity and supply | possible amounts of output | Check how much sellers would actually offer at a price as well as what they could make. |

## Dependencies and stopping boundary

Capacity is a limit on feasible production. A supply schedule describes offers at prices. A shift does not establish the market-clearing quantity.

## Selection procedure

**Worked example** · A printer can make 100 posters daily. At two tokens each it offers 70 before a paper cost increase and 50 afterward.

Capacity stays constant while the offer at two falls.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Seller survey | Pair each quoted amount with the output price and input conditions. |

## Failure signs

A new machine is recorded as a supply increase before the seller's offer has been examined.

## Cross-references

- [Market, Competition, Production, Labor, Capital, and Finance](market-competition-production-labor-capital-finance.md)
- [Cost, Price, Value, Utility, and Return](cost-price-value-return.md)
- [Operational Resource, Capacity, Demand, and Allocation](operational-resource-capacity-demand.md)
- [Market equilibrium and plans that coincide](market-equilibrium.md)

## Sources and provenance

- [3.5 Other Determinants of Supply](https://pressbooks.bccampus.ca/uvicecon103/chapter/other-determinants-of-supply/) · pressbooks.bccampus.ca
- [3.4 Building Supply and Producer Surplus](https://pressbooks.bccampus.ca/uvicecon103/chapter/3-4-building-supply-and-producer-surplus/) · pressbooks.bccampus.ca
- [OpenStax, shifts in demand and supply](https://openstax.org/books/principles-economics-2e/pages/3-2-shifts-in-demand-and-supply-for-goods-and-services) · openstax.org

The example is synthetic. The choice of distinctions and their application are editorial.
