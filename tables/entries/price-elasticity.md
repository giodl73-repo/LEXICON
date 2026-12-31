# Price elasticity and proportional response

Status: candidate anchor entry

## Orientation

Own-price elasticity compares the proportional change in quantity with a proportional change in the good's price along a specified relationship. State whether demand or supply is measured, the sign convention and the method for finite changes. An arc calculation can use the midpoint of each pair as its base.

**How large is a quantity response relative to a price change?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `elasticity-object` | Whose response is being measured? | quantity and price relation under study |
| `proportional-quantity-change` | Which reference quantity is used? | quantity difference relative to its base |
| `proportional-price-change` | Which reference price is used? | price difference relative to its base |
| `arc-convention` | Are both changes calculated by the same convention? | choice of base across a finite interval |
| `elasticity-sign` | Is the ratio signed or given as a magnitude? | direction retained or suppressed in reporting |

## Root factorization

```text
price-elasticity
  := quantity and price relation under study
   x quantity difference relative to its base
   x price difference relative to its base
   x choice of base across a finite interval
   x direction retained or suppressed in reporting
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Slope and elasticity | measures of responsiveness | A slope compares unit changes. Elasticity compares proportional changes so units cancel. |

## Dependencies and stopping boundary

A mathematical derivative can support a local elasticity. This entry also treats finite changes under an explicit convention. Two market outcomes need not lie on a single demand curve.

## Selection procedure

**Worked example** · On one demand schedule price rises from nine to eleven and quantity falls from 110 to 90.

Midpoint changes are plus twenty and minus twenty percent. The signed arc elasticity is minus one.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Price comparison | Compute the two percentage changes separately before taking their ratio. |

## Failure signs

A two-unit fall in quantity per currency unit is reported as an elasticity without specifying the price and quantity bases.

## Cross-references

- [Cost, Price, Value, Utility, and Return](cost-price-value-return.md)
- [Mathematical Function, Variable, Equation, Identity, Solution, Root, Derivative, Iteration, and Convergence](mathematical-relation-solving.md)
- [Comparative Quantity](comparative-quantity.md)
- [Shifts in demand and movement along a curve](demand-shift.md)

## Sources and provenance

- [Principles of Microeconomics, price elasticity of demand](https://ecampusontario.pressbooks.pub/principlesofmicroeconomicscdn/chapter/6-1-price-elasticity-of-demand/) · ecampusontario.pressbooks.pub
- [Economics 101, elasticity exercises and solutions](https://home.uchicago.edu/~kanit/kanitk/Teaching_%28UW-Madison%29/Entries/2013/1/21_ECON_101__Principles_of_Microeconomics%28Fall_2012%29_files/handout7_with_solutions.pdf#page=1) · home.uchicago.edu
- [6.5 Elasticity of supply](https://ecampusontario.pressbooks.pub/principlesofmicroeconomicscdn/chapter/6-5-elasticity-of-supply/) · ecampusontario.pressbooks.pub

The example is synthetic. The choice of distinctions and their application are editorial.
