# Labor underutilization and wider measures

Status: candidate anchor entry

## Orientation

Underutilization measures can extend beyond measured unemployment to selected people outside the labor force or people working part time who seek more work. The additional categories, denominators and treatment of overlap vary by measure. State the components before comparing rates.

**Whose unmet demand for work enters a broader indicator?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `underutilization-measure` | Which definition is being used? | named combination of categories |
| `marginal-attachment` | How recent was the search and is work wanted? | specified connection to work outside the labor force |
| `time-related-underemployment` | What hours, preference and availability conditions apply? | employment with qualifying unmet demand for hours |
| `expanded-denominator` | Which groups are added beneath the numerator? | base enlarged for additional participants |
| `overlap-control` | Where are duplicate classifications resolved? | rule for counting distinct people once |

## Root factorization

```text
labor-underutilization
  := named combination of categories
   x specified connection to work outside the labor force
   x employment with qualifying unmet demand for hours
   x base enlarged for additional participants
   x rule for counting distinct people once
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Unemployment and broader slack | indicators of unmet demand for work | Check whether employed people seeking hours or additional groups outside the labor force are included. |

## Dependencies and stopping boundary

Operational capacity measures potential throughput of a resource. Labor underutilization classifies people using a survey rule. It cannot supply an exact number of hours available.

## Selection procedure

**Worked example** · A survey counts 90 employed people, ten unemployed and five additional marginally attached people. Four employed people qualify for its part-time component.

Its broader ratio counts nineteen over 105. The four employed people are already in the base.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Indicator key | Build a numerator and denominator from the same named measure before comparing years. |

## Failure signs

A broad numerator is divided by the smaller unemployment denominator without documenting the change.

## Cross-references

- [Labor status and job quality](labor-status-quality.md)
- [Market, Competition, Production, Labor, Capital, and Finance](market-competition-production-labor-capital-finance.md)
- [Operational Resource, Capacity, Demand, and Allocation](operational-resource-capacity-demand.md)
- [Labor force participation and the population base](labor-force-participation.md)

## Sources and provenance

- [BLS, alternative measures of labor underutilization](https://www.bls.gov/news.release/empsit.t15.htm) · www.bls.gov
- [BLS, alternative measures of labor underutilization by state](https://www.bls.gov/lau/stalt.htm) · www.bls.gov
- [ILOSTAT, labour force statistics](https://ilostat.ilo.org/databases/lfs/description/) · ilostat.ilo.org

The example is synthetic. The choice of distinctions and their application are editorial.
