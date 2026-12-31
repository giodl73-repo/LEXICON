# Nest fate and exposure time

Status: candidate anchor entry

## Orientation

A nest found close to fledging has already survived an interval that an observer missed. A proportion of found nests that succeed can differ from survival over the entire nesting period. Exposure-based estimates account for time under observation.

**What time at risk did the monitored nests contribute?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `nest-initiation` | When did this attempt start? | beginning of the nesting attempt |
| `nest-discovery` | How far into the attempt was the nest found? | age at first observation |
| `nest-exposure` | How much time at risk did each nest contribute? | known or estimated time under observation |
| `nest-fate` | Which evidence supports the assigned fate? | success, failure or uncertain outcome |
| `daily-nest-survival` | How are daily probabilities combined for the period? | probability of surviving a day at risk |

## Root factorization

```text
nest-survival
  := beginning of the nesting attempt
   x age at first observation
   x known or estimated time under observation
   x success, failure or uncertain outcome
   x probability of surviving a day at risk
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Success among nests found and full-period survival | counts of successful nests | Compare age at discovery and exposure before applying a result to the entire attempt. |

## Dependencies and stopping boundary

A time interval supplies a duration. Nest survival analysis also accounts for when nests can enter the observed set and when their fates become unknown.

## Selection procedure

**Worked example** · Two nests fledge on Friday. One was observed for a fortnight and the other since Thursday.

Count two observed successes and retain the unequal exposure. The record alone cannot supply complete histories from initiation.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Nesting register | Include discovery stage and last known active date with the outcome. |

## Failure signs

A group of late discoveries is treated as though every attempt entered at laying.

## Cross-references

- [Instant, Duration, Interval, Deadline, and Schedule](temporal-organization.md)
- [Population, Sample, Estimand, Estimate, and Generalization](sampling-generalization.md)
- [Apparent survival and permanent departure](apparent-survival.md)

## Sources and provenance

- [USGS, review of nest survival estimation methods](https://www.usgs.gov/publications/nest-survival-estimation-a-review-alternatives-mayfield-estimator) · www.usgs.gov
- [USGS, monitoring nesting waterbirds in South Bay](https://pubs.usgs.gov/publication/ofr20231067/full) · pubs.usgs.gov

The example is synthetic. The choice of distinctions and their application are editorial.
