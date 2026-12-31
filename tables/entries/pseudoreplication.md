# Pseudoreplication and subsampling

Status: candidate anchor entry

## Orientation

Pseudoreplication occurs when observations sharing one assignment or realization are treated as independent replications of the contrast. Subsamples can sharpen a unit's description while leaving the number of independent assignments fixed.

**When do repeated measurements inflate the apparent replication?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `treatment-delivery-unit` | Where could the condition have varied independently? | level at which exposure differs |
| `subsample-within-unit` | How many observations describe the same experimental unit? | measurements nested inside one assignment |
| `technical-repeat` | Which variation can repeated readings reveal? | repeated reading of one specimen |
| `replication-count` | How many separate realizations contribute? | distinct assignments supporting a contrast |
| `pseudoreplicated-contrast` | Which comparisons reuse the same assignment? | claimed independence and shared exposure |

## Root factorization

```text
pseudoreplication
  := level at which exposure differs
   x measurements nested inside one assignment
   x repeated reading of one specimen
   x distinct assignments supporting a contrast
   x claimed independence and shared exposure
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Replicating a treatment and measuring it repeatedly | more rows in the file | Trace where a different condition could have been assigned. Rows downstream of one allocation share it. |

## Dependencies and stopping boundary

Experimental comparison identifies the experimental unit. This entry tests a mismatch between that unit and the replication claimed in a report. Independent replication of an entire study is a broader question.

## Selection procedure

**Worked example** · A lighting trial assigns lamps to six rooms and records ten desks in each. All desks in a room share the lamp.

Describe sixty desk readings and six independently assigned rooms. Preserve the grouping when estimating variability.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Observation count | Count the level at which the contrast could vary independently. |

## Failure signs

Thousands of readings from one treated and one untreated tank are described as thousands of treatment assignments.

## Cross-references

- [Experimental manipulation and observational comparison](experimental-comparison.md)
- [Replication and reproducibility](replication-reproducibility.md)
- [Cluster sampling and primary sampling units](cluster-sampling.md)

## Sources and provenance

- [Introduction to Design of Experiments – STAT 503 — Design of Experiments](https://online.stat.psu.edu/stat503/Lesson01) · online.stat.psu.edu
- [Nested and Split Plot Designs – STAT 503 — Design of Experiments](https://online.stat.psu.edu/stat503/Lesson14) · online.stat.psu.edu

The example is synthetic. The choice of distinctions and their application are editorial.
