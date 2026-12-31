# Convex costs and diminishing marginal returns

Status: candidate anchor entry

## Orientation

With a fixed workshop and one variable input at a constant price, additional hours can produce progressively less extra output. Equal additions to output then need increasing amounts of the input. This gives rising marginal cost. More generally a convex cost curve allows the marginal cost to stay level or rise over the modeled range.

**Why would a model assume that cost is convex in output?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `output-domain` | What output range and time horizon are being modeled? | range of the assumption |
| `input-constraint` | Which inputs stay fixed as output grows? | fixed capacity |
| `incremental-product` | How much additional output comes from the next input unit? | marginal product |
| `cost-curvature` | Do successive equal output increments cost at least as much as earlier ones? | shape in output |
| `scale-alternative` | Where could specialization or a new technology lower incremental cost? | limits of convexity |

## Root factorization

```text
convex-production-cost
  := range of the assumption
   x fixed capacity
   x marginal product
   x shape in output
   x limits of convexity
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| High cost and rising marginal cost | production consumes resources | Subtract successive total costs at equal output steps. A large fixed charge alone need not raise the cost of the next unit. |

## Dependencies and stopping boundary

This is convexity in quantity at given input prices. Start-up effects and economies of scale can change the shape. A few samples test discrete increments without proving a smooth curve between them.

## Selection procedure

**Worked example** · Three equal batches require two, three and five extra hours in a fixed workshop. Each hour costs the same.

Compare the additional labor cost of each batch. It rises here. Recheck the assumption if expansion lets the workshop specialize.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Cost-curve diagram | Explain the production conditions that can justify the modeled curvature. |

## Failure signs

A modeler sees total cost increasing and infers convexity without comparing increments.

## Cross-references

- [Marginal cost and a change of output](marginal-cost.md)
- [Market, Competition, Production, Labor, Capital, and Finance](market-competition-production-labor-capital-finance.md)
- [Cost, Price, Value, Utility, and Return](cost-price-value-return.md)
- [Wages, prices and a second round](wage-price-feedback.md)

## Sources and provenance

- [Columbia, production and cost in a one-input model](https://www.columbia.edu/~md3405/Choice_PHD_Producer_1_18.pdf) · www.columbia.edu
- [OpenStax, costs in the short run](https://openstax.org/books/principles-economics-3e/pages/7-3-costs-in-the-short-run) · openstax.org

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
