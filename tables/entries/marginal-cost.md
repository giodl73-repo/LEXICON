# Marginal cost and a change of output

Status: candidate anchor entry

## Orientation

Marginal cost concerns the change in total cost associated with a change in output. In discrete records, match the interval to the question and divide by the added units when reporting cost per unit. Average cost instead allocates total cost over total output.

**What extra cost accompanies the next increment of output?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `starting-output` | How much is already produced? | quantity at the current operating point |
| `output-increment` | How large is the change? | additional units under consideration |
| `total-cost-change` | What does the increment add to total cost? | difference in cost across output levels |
| `incremental-unit-cost` | What is the cost per added unit over this interval? | extra cost divided by extra units |
| `capacity-step` | Does the next unit require a new block of capacity? | discrete change in required resources |

## Root factorization

```text
marginal-cost
  := quantity at the current operating point
   x additional units under consideration
   x difference in cost across output levels
   x extra cost divided by extra units
   x discrete change in required resources
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Average and marginal cost | cost per unit of production | Compare the total divided by all units with the difference divided by added units. |

## Dependencies and stopping boundary

A derivative describes a local rate in a continuous model. A production ledger may instead justify a finite difference across a block. The two need not coincide.

## Selection procedure

**Worked example** · Ten posters cost 70 to print and eleven cost 74.

The eleventh costs four more even though the average for the first ten is seven.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Cost schedule | Write adjacent output levels beside their total costs and take differences. |

## Failure signs

A one-off setup payment is charged in full to each additional copy.

## Cross-references

- [Cost, Price, Value, Utility, and Return](cost-price-value-return.md)
- [Market, Competition, Production, Labor, Capital, and Finance](market-competition-production-labor-capital-finance.md)
- [Mathematical Function, Variable, Equation, Identity, Solution, Root, Derivative, Iteration, and Convergence](mathematical-relation-solving.md)
- [Comparative advantage and opportunity cost](comparative-advantage.md)

## Sources and provenance

- [University of Victoria, marginal analysis](https://pressbooks.bccampus.ca/uvicecon103/chapter/1-3-marginal-analysis/) · pressbooks.bccampus.ca
- [University of Victoria, building producer theory](https://pressbooks.bccampus.ca/uvicecon103/chapter/7-1-building-producer-theory/) · pressbooks.bccampus.ca

The example is synthetic. The choice of distinctions and their application are editorial.
