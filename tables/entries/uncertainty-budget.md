# Uncertainty budget and component contributions

Status: candidate anchor entry

## Orientation

An uncertainty budget lists inputs to a measurement model and how their uncertainty affects the result. Repeated readings characterize some contributions. A certificate or a resolution bound can supply others. Dependence between inputs affects how contributions combine.

**Which sources of uncertainty are represented in the reported total?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `budget-measurand` | Which result is the budget attached to? | quantity and reporting conditions |
| `type-a-evaluation` | Which component comes from repeated observations? | statistical analysis of measured values |
| `type-b-evaluation` | Which component draws on other information? | information outside the repeated series |
| `sensitivity-coefficient` | How does an input change the result? | response of the output to an input |
| `component-covariance` | Which inputs may move together? | shared sources of uncertainty |

## Root factorization

```text
uncertainty-budget
  := quantity and reporting conditions
   x statistical analysis of measured values
   x information outside the repeated series
   x response of the output to an input
   x shared sources of uncertainty
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Repeatability estimate and uncertainty budget | dispersion expressed in measurement units | Trace the model inputs that repeated runs leave fixed, including the common calibration. |

## Dependencies and stopping boundary

Measurement uncertainty describes the dispersion attributed to a quantity. A budget explains its component structure. Selecting an acceptance limit belongs to the intended use.

## Selection procedure

**Worked example** · Ten length readings use one scale with one correction. Averaging changes the contribution from reading scatter.

Retain the common correction uncertainty and examine dependence before combining it with the scatter.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Summary error bar | Identify contributions that repeated readings cannot expose. |

## Failure signs

The report divides the uncertainty of a shared reference by the square root of the repeat count.

## Cross-references

- [Probability, Risk, and Uncertainty](probability-risk-uncertainty.md)
- [Mean, Median, Quantile, Variance, Standard Deviation, Standard Error, and Confidence Interval](statistical-summary-interval.md)
- [Prediction interval and individual response](prediction-interval.md)

## Sources and provenance

- [JCGM VIM 2.26, Measurement uncertainty](https://jcgm.bipm.org/vim/en/2.26.html) · jcgm.bipm.org
- [JCGM VIM 2.28, Type A evaluation of measurement uncertainty](https://jcgm.bipm.org/vim/en/2.28.html) · jcgm.bipm.org
- [Uncertainties of calibrated values](https://itl.nist.gov/div898/handbook/mpc/section3/mpc367.htm) · itl.nist.gov

The example is synthetic. The choice of distinctions and their application are editorial.
