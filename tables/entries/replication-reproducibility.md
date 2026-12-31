# Replication and reproducibility

Status: candidate anchor entry

## Orientation

Under the National Academies convention used here, computational reproducibility asks whether the same data and computational steps yield consistent results. Replicability concerns studies that collect their own data on the same scientific question. Other communities use different labels.

**What repeats, and with which data or procedures?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `computational-reproduction` | Can the reported result be obtained from the original materials? | original inputs, code and environment |
| `independent-reanalysis` | How does another method affect the original result? | alternative analysis on existing data |
| `study-replication` | What happens when the question is studied with new data? | new observations and shared question |
| `protocol-fidelity` | Which differences matter to the intended comparison? | design features preserved or varied |
| `result-compatibility` | On what basis are the results considered consistent? | effect scale, uncertainty and criterion |

## Root factorization

```text
replication-reproducibility
  := original inputs, code and environment
   x alternative analysis on existing data
   x new observations and shared question
   x design features preserved or varied
   x effect scale, uncertainty and criterion
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Rerun and replication | a repeated analysis | Identify whether new observations entered the comparison. |

## Dependencies and stopping boundary

Evidence and prediction cover support and evaluation. This entry classifies the repeat operation and the dimensions that were deliberately held fixed.

## Selection procedure

**Worked example** · Two teams obtain the same table from the same archived file. A third collects observations at new sites and obtains a less precise estimate.

Report the shared-file check separately from the new-site estimate. Compare uncertainty and scope before calling the estimates incompatible.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Reproduction checklist | Name which inputs were shared and which observations were newly collected. |

## Failure signs

Multiple copies of the same data are counted as independent replications.

## Cross-references

- [Claim and Evidence](claim-evidence.md)
- [Prediction, Forecast, Conditional Projection, Backtest, and Forecast Skill](prediction-forecast-conditional-projection-backtest-skill.md)

## Sources and provenance

- [Read "Reproducibility and Replicability in Science" at NAP.edu](https://www.nationalacademies.org/read/25303/chapter/3) · nationalacademies.org
- [Reproducibility and Replicability in Research](https://www.nationalacademies.org/news/reproducibility-and-replicability-in-research) · nationalacademies.org

The example is synthetic. The comparison is an editorial application of the cited material.
