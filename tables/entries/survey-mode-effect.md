# Patient experience and the way the question was asked

Status: candidate anchor entry

## Orientation

Who responds and how people answer can vary with the collection mode. A mode effect concerns differences associated with the way questions are administered. Case-mix adjustment addresses measured respondent characteristics. Compare like instruments, periods and populations, and use a supported mode comparison or adjustment when the mode changes.

**Can moving a survey from paper to telephone change a service score?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `administration-mode` | How did respondents receive and answer the questions? | survey channel |
| `question-equivalence` | Did both groups receive the same survey items and response options? | instrument comparability |
| `respondent-composition` | Which respondent characteristics differ across channels? | case mix |
| `mode-contrast` | What evidence separates a channel effect from a population change? | comparison design |
| `adjustment-basis` | Which tested correction was applied and where does it apply? | scope of mode adjustment |

## Root factorization

```text
survey-mode-effect
  := survey channel
   x instrument comparability
   x case mix
   x comparison design
   x scope of mode adjustment
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Mode effect and nonresponse bias | the observed responses can change | Separate who supplied an answer from how a comparable respondent might answer through another channel. |

## Dependencies and stopping boundary

A care experience score records reported experience. It need not measure the clinical effect of treatment. Mode corrections are instrument- and setting-specific.

## Selection procedure

**Worked example** · One clinic switches from mail to phone and its highest rating becomes more common. A neighboring clinic continues by mail.

Check the survey wording, respondent mix and evidence about channel differences. An overlap period with comparable administration groups can help interpret the break.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Survey scorecard | Identify a change of channel that a stable rating formula cannot remove. |

## Failure signs

A service claims credit for a rise that begins exactly when interviewers replace self-completion.

## Cross-references

- [Patient experience reports and overall ratings](patient-experience-report.md)
- [Survey nonresponse and differential participation](survey-nonresponse.md)
- [Case mix and risk-adjusted outcomes](case-mix-adjustment.md)
- [Run charts and a sustained change in service](service-run-chart.md)

## Sources and provenance

- [CMS, survey methods and adjustments](https://www.cms.gov/medicare/quality-initiatives-patient-assessment-instruments/hospitalqualityinits/downloads/hcahpsfaq092713.pdf) · www.cms.gov
- [CMS, hospital survey methods](https://www.cms.gov/medicare/quality-initiatives-patient-assessment-instruments/hospitalqualityinits/downloads/hospitalhcahpsfactsheet201007.pdf) · www.cms.gov

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
