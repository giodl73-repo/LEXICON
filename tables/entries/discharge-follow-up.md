# Scheduled and completed follow-up after discharge

Status: candidate anchor entry

## Orientation

A follow-up measure has an eligible discharge, a defined interval and a list of acceptable contacts. A plan, attempted call, appointment and recorded encounter describe different degrees of completion.

**Which post-discharge contacts count as completed follow-up?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `eligible-discharge` | Which discharges start a follow-up interval? | departure entering the follow-up measure |
| `follow-up-plan` | What was arranged before or after departure? | intended contact and responsible service |
| `outreach-attempt` | Was contact attempted or actually made? | attempted communication after discharge |
| `qualifying-follow-up` | Which encounter qualifies for this measure? | completed event satisfying the reporting rule |
| `follow-up-interval` | Does the qualifying contact fall in the window? | elapsed time from the index discharge |

## Root factorization

```text
discharge-follow-up
  := departure entering the follow-up measure
   x intended contact and responsible service
   x attempted communication after discharge
   x completed event satisfying the reporting rule
   x elapsed time from the index discharge
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| An appointment made and follow-up completed | a future contact in the discharge record | Find the documented outcome and its date before counting completion. |

## Dependencies and stopping boundary

Referral closure concerns completion of the specified handoff. Follow-up measurement tests a later contact against a discharge-based window and an explicit event definition.

## Selection procedure

**Worked example** · A booking is made before discharge. A call goes unanswered two days later and an eligible encounter occurs on day six.

For a local seven-day completion measure, count the day-six encounter. Preserve the earlier outreach separately.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Discharge checklist | Show scheduling, attempts and completed contacts as separate steps. |

## Failure signs

A booking date is substituted for the date of an attended contact.

## Cross-references

- [Care referral and continuity handoff](care-handoff.md)
- [Care, Health Service, Provider, Recipient, Pathway, and Continuity](care-health-service-provider-recipient-pathway-continuity.md)
- [Waiting time and the care clock](care-waiting-time.md)

## Sources and provenance

- [CMS, example measure for follow-up after hospitalization](https://qpp.cms.gov/docs/QPP_quality_measure_specifications/CQM-Measures/2023_Measure_391_MIPSCQM.pdf#page=1) · qpp.cms.gov
- [Patient Safety During Hospital Discharge](https://psnet.ahrq.gov/perspective/patient-safety-during-hospital-discharge) · psnet.ahrq.gov
- [Care Transitions](https://psnet.ahrq.gov/perspective/care-transitions) · psnet.ahrq.gov

The example is synthetic. The choice of distinctions and their application are editorial.
