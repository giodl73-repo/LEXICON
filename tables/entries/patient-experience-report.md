# Patient experience reports and overall ratings

Status: candidate anchor entry

## Orientation

An experience item asks the respondent about a particular part of care. A global rating summarizes an evaluation on a scale. A top-category percentage depends on which responses count and which answers enter its denominator.

**Does the survey report an event or an overall evaluation?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `experience-item` | What did the person report happening? | specified event or interaction |
| `survey-recall-period` | Which encounters should inform the answer? | visits or dates the question covers |
| `global-care-rating` | What was the respondent asked to rate as a whole? | overall evaluation on a response scale |
| `top-category-rule` | Which categories enter the reported numerator? | response options receiving credit |
| `eligible-survey-responses` | Which responses belong in its denominator? | applicable, valid answers to this item |

## Root factorization

```text
patient-experience-report
  := specified event or interaction
   x visits or dates the question covers
   x overall evaluation on a response scale
   x response options receiving credit
   x applicable, valid answers to this item
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Always receiving an explanation and rating care highly | a favorable response | Read the item wording and scoring rule before treating a rating as a report of an event. |

## Dependencies and stopping boundary

A score supplies a summary. Patient experience measurement also specifies the event, the person reporting it and the visits to which an answer applies.

## Selection procedure

**Worked example** · A respondent rates the visit highly and reports receiving directions only sometimes.

Preserve both answers. A global rating cannot replace the frequency response about directions.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Survey dashboard | Show the exact item type, period and credited response categories. |

## Failure signs

A high overall rating becomes an estimate of how often a particular action occurred.

## Cross-references

- [Care, Health Service, Provider, Recipient, Pathway, and Continuity](care-health-service-provider-recipient-pathway-continuity.md)
- [Evaluation Measure, Scale, Criterion, and Score](evaluation-measure-scale-criterion.md)
- [Patient-reported outcomes and proxy reports](patient-reported-outcome.md)

## Sources and provenance

- [AHRQ, patient experience measures from the CAHPS Health Plan Survey](https://www.ahrq.gov/sites/default/files/wysiwyg/cahps/surveys-guidance/hp/about/measures_hp50_2109.pdf#page=13) · www.ahrq.gov
- [AHRQ, preparing CAHPS survey data for analysis](https://www.ahrq.gov/sites/default/files/wysiwyg/cahps/surveys-guidance/helpful-resources/analysis/preparing-data-for-analysis.pdf#page=10) · www.ahrq.gov
- [CAHPS Data Tools – Consumer Assessment of Healthcare Providers and Systems](https://datatools.ahrq.gov/cahps/) · datatools.ahrq.gov

The example is synthetic. The choice of distinctions and their application are editorial.
