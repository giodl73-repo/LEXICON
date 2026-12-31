# Censored observations and reporting bounds

Status: candidate anchor entry

## Orientation

A censored observation locates a value relative to a bound or inside an interval. An observation reported below a specified limit retains information about its possible range. A missing sample carries a different kind of uncertainty.

**How much does a result below a reporting limit tell us?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `left-censoring` | Which limit lies above the unreported value? | known upper bound |
| `right-censoring` | What minimum does the record establish? | known lower bound |
| `interval-censoring` | Between which values does the observation fall? | lower and upper endpoints |
| `censor-indicator` | Which rows contain bounds in place of measured values? | flag and direction |
| `substitution-assumption` | What would justify replacing a bound with a point? | assigned value and justification |

## Root factorization

```text
censored-observation
  := known upper bound
   x known lower bound
   x lower and upper endpoints
   x flag and direction
   x assigned value and justification
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| A censored value and a missing observation | absence of a point estimate | Identify the inequality that the original record supports. An uncollected sample supplies none. |

## Dependencies and stopping boundary

Use this entry for partial numerical information. The distribution entry handles shape, while dataset documentation describes codes. Estimating an average under censoring requires additional assumptions.

## Selection procedure

**Worked example** · A counter displays more than 500 passages before it stops. Another counter loses power before the count starts.

Keep the first as a lower bound and the second as unavailable. Mark any later substitutions explicitly.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Result column | Preserve the direction and value of the reported bound. |

## Failure signs

A database sorts every below-limit row as an observed zero.

## Cross-references

- [Distribution, Shape, Skewness, Tail, Outlier, and Extreme Value](distribution-shape-skewness-tail-outlier-extreme-value.md)
- [Dataset documentation and documentation scope](dataset-documentation.md)
- [Missing data codes and applicable populations](missing-data-codes.md)

## Sources and provenance

- [Data Considerations](https://www.epa.gov/n-steps-online/data-considerations) · www.epa.gov
- [USGS, Reporting procedures for long-term method detection levels](https://pubs.usgs.gov/of/1999/0193/report.pdf#page=7) · pubs.usgs.gov

The example is synthetic. The choice of distinctions and their application are editorial.
