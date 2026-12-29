# Multiple jobholding and the unit of count

Status: candidate anchor entry

## Orientation

Multiple jobholding requires a person-level view of distinct qualifying jobs in a common period. Surveys can specify which combinations of employment arrangements qualify and how to select a main job. Several tasks or shifts may belong to one employment relationship.

**How many distinct jobs does this person hold during the reference week?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `job-distinction` | What makes these separate jobs? | boundary separating jobs in the survey |
| `simultaneous-holding` | Were both held during the reference week? | coexistence of jobs in the required period |
| `main-job-selection` | Which job takes priority under the instrument? | rule designating the primary job |
| `secondary-job` | What other job remains after identifying the main one? | additional qualifying employment |
| `person-job-reconciliation` | How many people hold the reported jobs? | relationship between worker counts and job counts |

## Root factorization

```text
multiple-jobholding
  := boundary separating jobs in the survey
   x coexistence of jobs in the required period
   x rule designating the primary job
   x additional qualifying employment
   x relationship between worker counts and job counts
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Two shifts and two jobs | separate entries on a schedule | Check employers and the survey's job boundary before counting roles. |

## Dependencies and stopping boundary

A worker supplies labor. This entry reconciles a person's separate job records under a defined survey rule. Counting payroll posts cannot by itself identify distinct people.

## Selection procedure

**Worked example** · One person works for two employers during the week. A coworker covers two shifts for just one of them.

Under the exercise's employer rule these are three jobs held by two people. One person is a multiple jobholder.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Employment roster | Group entries by person and week before counting qualifying jobs. |

## Failure signs

An employer's split shifts are counted as independent jobs for every worker.

## Cross-references

- [Market, Competition, Production, Labor, Capital, and Finance](market-competition-production-labor-capital-finance.md)
- [Labor status and job quality](labor-status-quality.md)
- [Cardinality, Ordinality, Rank, Index, Relationship Cardinality, and Ordinal Scale Value](cardinality-ordinality-rank-index-relationship-cardinality-ordinal-scale-value.md)
- [Hours actually worked and recorded time](hours-actually-worked.md)

## Sources and provenance

- [BLS, Current Population Survey concepts and definitions](https://www.bls.gov/cps/definitions.htm) · www.bls.gov
- [BLS, Handbook of Methods, household survey concepts](https://www.bls.gov/opub/hom/cps/concepts.htm) · www.bls.gov

The example is synthetic. The choice of distinctions and their application are editorial.
