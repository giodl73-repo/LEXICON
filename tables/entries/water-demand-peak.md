# Average day, maximum day and peak hour demand

Status: candidate anchor entry

## Orientation

Average daily volume, maximum daily volume and the highest hourly rate summarize different features of a demand series. Converting an average day into hourly units does not recover the largest observed hour. A peak also depends on the averaging window.

**Which period sets the demand figure in a water service report?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `average-day-demand` | What is the typical daily volume on this basis? | period volume divided by counted days |
| `maximum-day-demand` | Which day had the greatest total use? | largest daily volume in the reporting period |
| `peak-hour-demand` | Which hour sets the reported peak? | largest rate averaged over an eligible hour |
| `water-peaking-factor` | What common time unit supports the ratio? | peak relative to a specified average rate |
| `demand-window` | Which observations could contain the maximum? | fixed or rolling intervals and missing periods |

## Root factorization

```text
water-demand-peak
  := period volume divided by counted days
   x largest daily volume in the reporting period
   x largest rate averaged over an eligible hour
   x peak relative to a specified average rate
   x fixed or rolling intervals and missing periods
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| A maximum day and a peak hour | a high period of demand | Inspect the within-day profile. The busiest hour may occur away from the largest day. |

## Dependencies and stopping boundary

Demand is a rate or amount required. A peak statistic also selects a clock, averaging rule and observation span. Short peaks can disappear in long averages.

## Selection procedure

**Worked example** · A day uses 240 cubic meters, including an hour with 25. Another day uses 300, evenly at 12.5 per hour.

The second day has higher volume. The first includes a much higher hourly rate, even though its average is only ten.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Demand summary | Keep interval length, coverage dates and rate units attached to the maximum. |

## Failure signs

A maximum daily volume divided by 24 is labeled the observed peak hour.

## Cross-references

- [Operational Resource, Capacity, Demand, and Allocation](operational-resource-capacity-demand.md)
- [Instant, Duration, Interval, Deadline, and Schedule](temporal-organization.md)
- [Coincident and separate demand peaks](coincident-peak.md)

## Sources and provenance

- [EPA, water conservation planning measures](https://www.epa.gov/sites/default/files/2017-03/documents/part-4-intermediate-guidelines.pdf#page=15) · www.epa.gov
- [EPA, supply planning and demand definitions](https://www.epa.gov/sites/default/files/2019-08/documents/sanitary_survey_learners_guide_508_8.27.19.pdf#page=207) · www.epa.gov

The example is synthetic. The choice of distinctions and their application are editorial.
