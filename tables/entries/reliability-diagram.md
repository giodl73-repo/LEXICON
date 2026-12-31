# Reliability diagrams for probability forecasts

Status: candidate anchor entry

## Orientation

A reliability diagram groups probability forecasts and plots their probabilities against observed event frequencies in those groups. A diagonal represents calibration on the chosen scale. The number of cases, binning and sampling variation matter when interpreting departures.

**When this forecaster says seven in ten, how often does the event occur?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `forecast-bin` | Which predictions are collected together? | group of forecasts on a probability range |
| `bin-probability` | Is the horizontal value a mean or a label? | representative predicted probability for a group |
| `observed-bin-frequency` | How many outcomes occurred among those forecasts? | events divided by verified forecasts in a group |
| `calibration-line` | Which side of equality contains the plotted point? | reference where predicted and observed proportions match |
| `bin-support` | How much evidence contributes to this comparison? | number of verified cases behind the point |

## Root factorization

```text
reliability-diagram
  := group of forecasts on a probability range
   x representative predicted probability for a group
   x events divided by verified forecasts in a group
   x reference where predicted and observed proportions match
   x number of verified cases behind the point
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Calibration and sharpness | properties of probability forecasts | Compare probabilities with observed rates for calibration and inspect the spread of forecasts themselves for sharpness. |

## Dependencies and stopping boundary

Forecast skill compares scores with a benchmark. A reliability diagram examines one aspect of behavior by probability level. Matching the diagonal leaves other aspects open.

## Selection procedure

**Worked example** · Twenty forecasts give a 70 percent chance of a shower. Fourteen showers occur.

Plot 0.70 against 0.70 for that group. Check other groups before claiming overall calibration.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Forecast report | Print the number of verified cases alongside every plotted point. |

## Failure signs

The forecast histogram is read as a reliability diagram despite having no observed outcomes.

## Cross-references

- [Prediction, Forecast, Conditional Projection, Backtest, and Forecast Skill](prediction-forecast-conditional-projection-backtest-skill.md)
- [Probability, Risk, and Uncertainty](probability-risk-uncertainty.md)
- [Evaluation Measure, Scale, Criterion, and Score](evaluation-measure-scale-criterion.md)
- [Base rates and case evidence in judgment](base-rate-neglect.md)

## Sources and provenance

- [Reliability and sharpness diagrams](https://www.metoffice.gov.uk/research/climate/seasonal-to-decadal/gpc-outlooks/user-guide/interpret-reliability) · www.metoffice.gov.uk
- [World Meteorological Organization, forecast verification recommendations](https://iri.columbia.edu/wp-content/uploads/2016/12/CCl-verification-recommendations-final.pdf#page=38) · iri.columbia.edu

The example is synthetic. The choice of distinctions and their application are editorial.
