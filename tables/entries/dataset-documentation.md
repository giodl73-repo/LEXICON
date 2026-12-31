# Dataset documentation and documentation scope

Status: candidate anchor entry

## Orientation

Dataset documentation connects a file to its study design, coding choices and transformations. Someone can reproduce a tally from a column while misreading who was eligible to answer the question.

**What must a future user know to reuse the data?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `study-description` | How were records obtained? | population and collection design |
| `variable-documentation` | What does each stored field represent? | item wording, units and code meanings |
| `missing-value-convention` | Which values indicate skips or refusals? | response status and sentinel codes |
| `data-derivation` | How was the derived column computed? | source fields and transformation steps |
| `reuse-documentation` | Which release supports the proposed analysis? | release, limitations and permissions |

## Root factorization

```text
dataset-documentation
  := population and collection design
   x item wording, units and code meanings
   x response status and sentinel codes
   x source fields and transformation steps
   x release, limitations and permissions
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Skipped item and zero | absence of a positive response | Check whether the person was asked the question at all. |

## Dependencies and stopping boundary

Sampling owns the inference population. The documentation question is which records of coding, collection and revision let a later analyst reconstruct the field's meaning.

## Selection procedure

**Worked example** · A travel file records 99 for people who skipped the commute module. Reading 99 as minutes raises the average for households with no worker.

Trace one household from questionnaire routing to its released code, then test whether the exclusion rule uses the right denominator.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| File layout | Account for the population behind each value and skip code. |

## Failure signs

An undocumented recode turns ineligible respondents into negative responses.

## Cross-references

- [Information, Data, Record, Schema, Signal, and Noise](information-data-signal-noise.md)
- [Population, Sample, Estimand, Estimate, and Generalization](sampling-generalization.md)

## Sources and provenance

- [UK Data Service, data-level documentation](https://ukdataservice.ac.uk/learning-hub/data-producer-support/preparing-data-for-sharing-and-reuse/documenting-and-describing-data/data-leveldocumentation/) · ukdataservice.ac.uk
- [Versioning](https://support.datacite.org/docs/versioning) · support.datacite.org

The example is synthetic. The comparison is an editorial application of the cited material.
