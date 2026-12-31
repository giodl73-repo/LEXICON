# Residual patterns and model adequacy

Status: candidate anchor entry

## Orientation

A residual compares an observation with its fitted value. Plotting residuals against a predictor, fitted value or run order can reveal structure hidden by an overall fit score. The appropriate pattern depends on the model and the diagnostic.

**What pattern survives after fitting the model?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `residual-definition` | Which direction and scale define the residual? | observed response and fitted response |
| `residual-curvature` | Does the fitted relation leave a bend? | systematic change in the center |
| `residual-spread` | Does variability grow with the fitted value? | dispersion across fitted levels |
| `residual-sequence` | Do neighboring observations depart together? | run order and dependence |
| `influential-observation` | How far does the fitted result move when the record is examined separately? | fit sensitivity to one record |

## Root factorization

```text
residual-structure
  := observed response and fitted response
   x systematic change in the center
   x dispersion across fitted levels
   x run order and dependence
   x fit sensitivity to one record
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| A large residual and an influential point | a record worth investigating | Compare the size of the departure with the change in the fitted relation when the observation's contribution changes. |

## Dependencies and stopping boundary

The general model entry describes representation. This entry inspects remaining structure under a fitted response. It supplies diagnostic questions and leaves the choice of replacement model open.

## Selection procedure

**Worked example** · Positive and negative errors average to zero. The first half of a run contains nearly all the positive errors.

Plot residuals in acquisition order. Examine time-dependent causes before relying on an independence assumption.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Single fit statistic | Inspect the residuals on the axis that corresponds to the suspected failure. |

## Failure signs

A high overall fit score ends the inspection even when a residual plot shows a curve.

## Cross-references

- [Model, Representation, and Simulation](model-representation-simulation.md)
- [Pattern, Regularity, Motif, Template, and Pattern Formation](pattern-regularity-motif-template-pattern-formation.md)
- [Prediction interval and individual response](prediction-interval.md)

## Sources and provenance

- [How can I tell if a model fits my data?](https://www.itl.nist.gov/div898/handbook/pmd/section4/pmd44.htm) · www.itl.nist.gov
- [Autocorrelation Plot](https://itl.nist.gov/div898/handbook/eda/section3/eda331.htm) · itl.nist.gov
- [Regression Diagnostics](https://www.itl.nist.gov/div898/software/dataplot/refman1/auxillar/regrdiag.htm) · www.itl.nist.gov

The example is synthetic. The choice of distinctions and their application are editorial.
