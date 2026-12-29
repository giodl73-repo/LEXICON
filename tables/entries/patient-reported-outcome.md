# Patient-reported outcomes and proxy reports

Status: candidate anchor entry

## Orientation

A patient-reported outcome comes directly from the person about their health without another person's interpretation. Assistance in recording a response can preserve that voice. A proxy judgment or clinical assessment has a different source.

**Who supplied the assessment of the person's own health?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `outcome-respondent` | Whose account determines the answer? | person providing the substantive response |
| `reported-health-domain` | What aspect of health is being described? | symptom, function or other aspect being assessed |
| `reporting-instrument` | How is the person's account elicited? | question, response choices and scoring |
| `recording-assistance` | Did assistance change who chose the answer? | support entering or relaying a response |
| `proxy-assessment` | Whose interpretation replaces direct self-report? | another person's judgment about the individual |

## Root factorization

```text
patient-reported-outcome
  := person providing the substantive response
   x symptom, function or other aspect being assessed
   x question, response choices and scoring
   x support entering or relaying a response
   x another person's judgment about the individual
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Assisted self-report and a proxy judgment | a helper completes the form | Ask who chose the response and whether the helper transmitted or interpreted it. |

## Dependencies and stopping boundary

A clinical outcome identifies what changed. The reporting distinction identifies the source of the assessment and how the answer entered the record.

## Selection procedure

**Worked example** · A person points to a response about daily activity and a helper marks the chosen box. On another form the helper independently estimates difficulty.

Preserve the first response as assisted self-report and the second as proxy assessment under this definition.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Outcome questionnaire | Record respondent and helper roles separately. |

## Failure signs

The login used to enter an answer is taken to identify who judged the outcome.

## Cross-references

- [Clinical Outcome, Response, Recovery, Remission, and Quality of Life](clinical-outcome-response-recovery-remission-quality-of-life.md)
- [Measurement proxy and construct validity](proxy-construct-validity.md)
- [Response shift in repeated self-assessment](response-shift.md)

## Sources and provenance

- [CMS, patient-reported outcomes and related measures](https://mmshub.cms.gov/about-quality/types/proms/overview) · mmshub.cms.gov
- [CMS, patient-reported outcome measure](https://mmshub.cms.gov/node/237) · mmshub.cms.gov
- [Patient-Reported Outcome-Based Performance Measure (PRO-PM) Evaluation — The Measures Management System](https://mmshub.cms.gov/about-quality/types/proms/evaluation) · mmshub.cms.gov

The example is synthetic. The choice of distinctions and their application are editorial.
