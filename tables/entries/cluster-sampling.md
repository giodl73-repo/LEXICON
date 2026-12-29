# Cluster sampling and primary sampling units

Status: candidate anchor entry

## Orientation

A cluster sample selects groups and then observes all or some members of selected groups. A respondent count can conceal how little independent geographic or institutional coverage the first stage supplies. The selection probabilities belong to the design at each stage.

**How many first-stage selections support this survey?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `primary-sampling-unit` | What can the first draw select? | group eligible for first selection |
| `secondary-sampling-unit` | What is selected inside each group? | member eligible within a selected group |
| `cluster-inclusion-chance` | How likely was the group to enter? | selection probability of a group |
| `within-cluster-association` | What information do group members share? | similarity among members of one group |
| `contributing-cluster` | Which first-stage selections remain represented? | selected group providing usable data |

## Root factorization

```text
cluster-sampling
  := group eligible for first selection
   x member eligible within a selected group
   x selection probability of a group
   x similarity among members of one group
   x selected group providing usable data
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| A cluster and a stratum | a grouping of population members | Ask whether the design selects some groups as units or draws units separately within every stratum. |

## Dependencies and stopping boundary

Sampling frames define the available units. Cluster sampling describes how groups enter the sample and how observations nest within them. Choosing weights and variance estimates requires the selection details.

## Selection procedure

**Worked example** · A survey selects five villages and visits every household within them. One village provides half the responses.

Report village counts alongside household counts. Check selection probabilities before extrapolating.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Respondent tally | Expose first-stage support for a population estimate. |

## Failure signs

Adding households to one village is treated as extending coverage to new villages.

## Cross-references

- [Population, Sample, Estimand, Estimate, and Generalization](sampling-generalization.md)
- [Sampling frame and coverage error](frame-coverage.md)
- [Survey weights and population controls](survey-weighting.md)

## Sources and provenance

- [Part 1 of Cluster and Systematic Sampling – STAT 506 — Sampling Theory and Methods](https://online.stat.psu.edu/stat506/Lesson07) · online.stat.psu.edu
- [Sampling – STAT 800 — Applied Research Methods](https://online.stat.psu.edu/stat800/Lesson03) · online.stat.psu.edu

The example is synthetic. The choice of distinctions and their application are editorial.
