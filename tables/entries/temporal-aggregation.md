# Time aggregation and observation frequency

Status: candidate anchor entry

## Orientation

A reporting interval can contain many observations. A daily record might show a sum, a mean, an extreme or a value at a specified instant. The timing convention and missing-interval rule affect whether two daily series are comparable.

**What statistic does a daily value represent?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `acquisition-cadence` | How frequently were values recorded? | spacing of observations |
| `reporting-bucket` | Which readings are assigned to a day? | window start, end and clock |
| `temporal-reducer` | What turns the readings into one value? | summary operation over a window |
| `coverage-requirement` | How much of the interval must be observed? | valid duration or count required |
| `snapshot-timing` | Which moment does a point-in-time value describe? | reference instant within the period |

## Root factorization

```text
temporal-aggregation
  := spacing of observations
   x window start, end and clock
   x summary operation over a window
   x valid duration or count required
   x reference instant within the period
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| A daily maximum and a daily mean | one row per calendar day | Read the summary operation before comparing the two numbers or merging their histories. |

## Dependencies and stopping boundary

Time organization defines intervals. The stock and flow distinction informs aggregation. This entry identifies how a data producer converts observations to records for those intervals.

## Selection procedure

**Worked example** · Two stations record water level every fifteen minutes. One exports the daily maximum and one the reading at midnight.

Request a common summary from the underlying series before ranking peak levels.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Daily series label | Recover the window and reducer behind each daily value. |

## Failure signs

Changing the export frequency is assumed to create a complete set of daily totals.

## Cross-references

- [Instant, Duration, Interval, Deadline, and Schedule](temporal-organization.md)
- [Stock, Flow, Accumulation, Balance, and Conservation](stock-flow-balance.md)
- [Event time, record time and time-zone offset](timestamp-semantics.md)

## Sources and provenance

- [USGS Water Data Collection Categories - USGS Water Data for the Nation](https://waterdata.usgs.gov/data-collection-categories) · waterdata.usgs.gov
- [Daily values environmental data retrieval (EDR)](https://api.waterdata.usgs.gov/ogcapi/beta/collections/daily-edr?f=html) · api.waterdata.usgs.gov
- [The RDF Data Cube Vocabulary](https://www.w3.org/TR/vocab-data-cube/) · www.w3.org

The example is synthetic. The choice of distinctions and their application are editorial.
