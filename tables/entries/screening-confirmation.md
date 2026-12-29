# Clinical screening and diagnostic confirmation

Status: candidate anchor entry

## Orientation

Screening seeks indications of a condition in a defined population under a program. Diagnostic assessment addresses whether a particular condition is present. A program can record invitations, results, follow-up and confirmation at different times.

**Which evidence changes disposition after screening?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `screening-population` | Who is included in the invitation count? | program criteria and eligible cohort |
| `screening-uptake` | Who completed screening? | tested people and time window |
| `screen-positive` | Which results meet the program's follow-up criterion? | classification under the screening protocol |
| `diagnostic-follow-up` | Which results received the planned evaluation? | assessment and completion status |
| `diagnostic-confirmation` | Which cases have documented confirmation under those criteria? | reference criteria and adjudication |

## Root factorization

```text
screening-confirmation
  := program criteria and eligible cohort
   x tested people and time window
   x classification under the screening protocol
   x assessment and completion status
   x reference criteria and adjudication
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Positive screen and confirmed case | recorded finding | Check the source of the status and the completion of follow-up before counting cases. |

## Dependencies and stopping boundary

Diagnosis describes clinical assessment. This entry interprets aggregate program records. Clinical decisions belong to qualified professionals using applicable guidance.

## Selection procedure

**Worked example** · A fictional report lists 60 positive screens. Forty have follow-up records, of which twelve document the target condition. Twenty outcomes are missing.

Report the twelve confirmations among those assessed and preserve the twenty unknowns. They cannot be counted as confirmed or ruled out.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Screening dashboard | Keep suspected, assessed, confirmed and outstanding records in distinct groups. |

## Failure signs

Unobserved follow-up is recorded as a negative assessment.

## Cross-references

- [Clinical Sign, Symptom, Syndrome, Diagnosis, Differential Diagnosis, and Prognosis](clinical-sign-symptom-syndrome-diagnosis-differential-diagnosis-prognosis.md)
- [Prevention, Intervention, Treatment, Therapy, and Rehabilitation](prevention-intervention-treatment-therapy-rehabilitation.md)

## Sources and provenance

- [Screening programmes: a short guide. Increase effectiveness, maximize benefits and minimize harm](https://www.who.int/publications/i/item/9789289054782) · who.int
- [WHO, steps in the screening pathway](https://cci4eu.aws-lcb.iarc.who.int/wp-content/uploads/2025/01/A_short_guide_to_cancer_screening_WHO.pdf#page=10) · cci4eu.aws-lcb.iarc.who.int

The example is synthetic. The comparison is an editorial application of the cited material.
