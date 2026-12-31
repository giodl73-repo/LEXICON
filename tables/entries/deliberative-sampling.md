# Civic lotteries and deliberative panel recruitment

Status: candidate anchor entry

## Orientation

A civic lottery can start with random invitations, continue through voluntary replies and end with a stratified draw. Each stage changes who can appear. A demographically balanced panel can still exclude a group at the first step.

**How did the conveners move from a public invitation list to the people in the room?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `civic-invitation-frame` | Who could receive an invitation? | list from which invitations are drawn |
| `panel-volunteer-pool` | Who accepted the invitation? | invitees who agree to serve |
| `civic-stratification` | Which dimensions guide selection? | composition criteria for the draw |
| `panel-draw` | How were people chosen from the willing pool? | method of filling the seats |
| `deliberative-retention` | Who remained to reach the recommendation? | participation through the final sessions |

## Root factorization

```text
deliberative-sampling
  := list from which invitations are drawn
   x invitees who agree to serve
   x composition criteria for the draw
   x method of filling the seats
   x participation through the final sessions
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Random invitation and random final panel | chance in recruitment | Trace replies, stratification and attendance between the draw and the final statement. |

## Dependencies and stopping boundary

Sampling describes inclusion chances. Deliberative recruitment also concerns who can take part in a joint process. It provides no automatic population estimate of opinions.

## Selection procedure

**Worked example** · A forum mails 2,000 invitations and draws 40 names from 180 volunteers. Thirty-five people attend the final meeting.

Distinguish invited, willing, selected and retained participants in any account of the recommendation.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Convening report | Follow a possible participant through each selection stage. |

## Failure signs

A stratified final panel is called a simple random sample of all residents.

## Cross-references

- [Public consultation and participation](public-consultation.md)
- [Population, Sample, Estimand, Estimate, and Generalization](sampling-generalization.md)
- [Stratification and aggregation](stratification-aggregation.md)
- [Descriptive representation and substantive advocacy](descriptive-representation.md)

## Sources and provenance

- [OECD, planning and evaluating a citizen participation process](https://www.oecd.org/en/publications/2022/09/oecd-guidelines-for-citizen-participation-processes_63b34541/full-report/component-6.html) · www.oecd.org
- [Evaluation Guidelines for Representative Deliberative Processes (EN)](https://www.oecd.org/content/dam/oecd/en/publications/reports/2021/11/evaluation-guidelines-for-representative-deliberative-processes_10b0cea1/10ccbfcb-en.pdf#page=33) · www.oecd.org

The example is synthetic. The choice of distinctions and their application are editorial.
