# Work stoppages, participants and time lost

Status: candidate anchor entry

## Orientation

A work stoppage in a labor dispute can follow worker or employer action. Series differ in event size and duration thresholds. Count the event, the workers and the workdays affected separately. A multi-site action may be treated as one event under a given definition.

**What stopped, who was involved and how is the interruption counted?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `stoppage-origin` | Who called or imposed the stop? | party initiating the interruption |
| `dispute-event` | Which sites and dates belong together? | boundary of one stoppage |
| `stoppage-threshold` | Which events enter this series? | minimum inclusion requirement |
| `workers-involved` | Whose participation or idleness is measured? | people counted as affected under the definition |
| `workdays-lost` | How many worker-days fall within the event? | scheduled working time affected |

## Root factorization

```text
work-stoppage
  := party initiating the interruption
   x boundary of one stoppage
   x minimum inclusion requirement
   x people counted as affected under the definition
   x scheduled working time affected
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Event count and time lost | summaries of work interruptions | Keep a dispute identifier separate from the people and days contributing to a time total. |

## Dependencies and stopping boundary

Conflict can occur during continuing work. A stoppage measure requires a qualifying interruption. Size filters limit claims about smaller events.

## Selection procedure

**Worked example** · Ten scheduled workers stop together for two full workdays under one dispute record.

The file contains one event and twenty worker-days lost under this counting convention.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Labor history | Tabulate event, workers and lost workdays in separate columns. |

## Failure signs

Twenty worker-days are reported as twenty separate disputes.

## Cross-references

- [Cooperation, Solidarity, Reciprocity, Conflict, and Reconciliation](cooperation-solidarity-reciprocity-conflict-reconciliation.md)
- [Market, Competition, Production, Labor, Capital, and Finance](market-competition-production-labor-capital-finance.md)
- [Instant, Duration, Interval, Deadline, and Schedule](temporal-organization.md)
- [Collective bargaining coverage](collective-bargaining-coverage.md)

## Sources and provenance

- [BLS, Work Stoppages, description of measures](https://www.bls.gov/wsp/publications/monthly-details/cbaws-m.htm) · www.bls.gov
- [Questions and Answers : U.S. Bureau of Labor Statistics](https://www.bls.gov/wsp/questions-and-answers.htm) · www.bls.gov
- [At least 44’000 work stoppages since 2010 - ILOSTAT](https://ilostat.ilo.org/blog/at-least-44000-work-stoppages-since-2010/) · ilostat.ilo.org

The example is synthetic. The choice of distinctions and their application are editorial.
