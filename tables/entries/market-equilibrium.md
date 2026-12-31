# Market equilibrium and plans that coincide

Status: candidate anchor entry

## Orientation

A simple market equilibrium occurs where quantity demanded equals quantity supplied for the same product, market and period. Actual purchases and sales must balance as transactions even when plans do not. Equilibrium need not imply fairness or stability.

**At what price do planned purchases and offers match in this model?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `market-scope` | Which offers and purchases are comparable? | product, place and time being modeled |
| `clearing-price` | What price matches the plans? | price at which planned quantities agree |
| `equilibrium-quantity` | How much would each side transact? | amount planned at the matching price |
| `excess-demand` | How large is the shortfall at this price? | desired purchases beyond offered quantity |
| `excess-supply` | How much remains without a planned buyer? | offers beyond desired purchases |

## Root factorization

```text
market-equilibrium
  := product, place and time being modeled
   x price at which planned quantities agree
   x amount planned at the matching price
   x desired purchases beyond offered quantity
   x offers beyond desired purchases
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Trade identity and market clearing | equal quantities in a market account | Compare desired purchases and offers independently of completed transactions. |

## Dependencies and stopping boundary

An equation states a relation between expressions. A market equilibrium attaches it to compatible plans. External effects and distribution remain separate questions.

## Selection procedure

**Worked example** · At three tokens buyers want 40 tickets and the hall offers 30. At four both plans specify 35.

The second row clears this schedule even if the first row records 30 completed purchases and sales.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Market model | Subtract offers from desired purchases at each candidate price. |

## Failure signs

A sold-out show is declared to be in equilibrium without asking how many additional people wanted tickets.

## Cross-references

- [Market, Competition, Production, Labor, Capital, and Finance](market-competition-production-labor-capital-finance.md)
- [Mathematical Function, Variable, Equation, Identity, Solution, Root, Derivative, Iteration, and Convergence](mathematical-relation-solving.md)
- [Operational Resource, Capacity, Demand, and Allocation](operational-resource-capacity-demand.md)
- [Shifts in demand and movement along a curve](demand-shift.md)

## Sources and provenance

- [OpenStax, demand and supply, key concepts](https://openstax.org/books/principles-economics-3e/pages/3-key-concepts-and-summary) · openstax.org
- [Demand, Supply and Markets](https://pressbooks.bccampus.ca/camosuncollegeecon103/chapter/demand-supply-and-markets/) · pressbooks.bccampus.ca

The example is synthetic. The choice of distinctions and their application are editorial.
