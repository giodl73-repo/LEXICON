# Asset life cycles and preservation alternatives

Status: candidate anchor entry

## Orientation

Life cycle planning compares how condition and service may develop under alternative treatment sequences. Initial work can change later needs. A common horizon, comparable service assumptions and attention to remaining value make the alternatives interpretable.

**Which years of service and later interventions enter an asset plan?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `analysis-horizon` | How long must each plan account for service? | years represented in each alternative |
| `condition-trajectory` | How is deterioration represented over time? | expected condition through the study period |
| `treatment-sequence` | Which future interventions does each plan assume? | timing of preservation, rehabilitation and replacement |
| `terminal-condition` | What does each plan leave at the horizon? | remaining service or value at the endpoint |
| `life-cycle-comparison` | What tradeoff appears across the full period? | costs and service outcomes over comparable paths |

## Root factorization

```text
asset-life-cycle-plan
  := years represented in each alternative
   x expected condition through the study period
   x timing of preservation, rehabilitation and replacement
   x remaining service or value at the endpoint
   x costs and service outcomes over comparable paths
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| The lowest first expense and the lowest cost over time | an inexpensive opening treatment | Include later work on a common time basis and compare the service remaining at the end. |

## Dependencies and stopping boundary

A maintenance trigger identifies when action is considered. A life cycle plan compares paths that can differ in timing, service and residual value. Forecast uncertainty remains.

## Selection procedure

**Worked example** · A light treatment costs less now but is assumed to recur twice in the study. A larger initial intervention lasts beyond its end.

Include the repeat costs and account for remaining service on a common basis before comparing the plans.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Preservation plan | Chart interventions and expected condition on a common horizon. |

## Failure signs

A first-year budget ranking is copied into a twenty-year comparison.

## Cross-references

- [Maintenance interval and intervention threshold](maintenance-threshold.md)
- [Cost, Price, Value, Utility, and Return](cost-price-value-return.md)
- [Bridge condition by count and deck area](bridge-condition-share.md)

## Sources and provenance

- [FHWA, life cycle planning for transportation assets](https://www.fhwa.dot.gov/asset/guidance/hif19006.pdf#page=77) · www.fhwa.dot.gov
- [FHWA, transportation asset management questions and answers](https://www.fhwa.dot.gov/asset/faq.cfm) · www.fhwa.dot.gov

The example is synthetic. The choice of distinctions and their application are editorial.
