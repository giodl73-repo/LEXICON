# Event time, record time and time-zone offset

Status: candidate anchor entry

## Orientation

A timestamp can identify an event, a receipt or a later publication. Local clock values can repeat during an offset change. The field definition, offset and precision shape which comparisons a stored value can support.

**Which instant or interval does a timestamp describe?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `event-timestamp` | When did the observed event take place? | occurrence and time scale |
| `ingest-timestamp` | When did the receiving service register it? | arrival at the receiving system |
| `local-clock-label` | What civil time was written down? | calendar fields and clock convention |
| `utc-offset` | Which occurrence of a repeated local hour is intended? | signed difference from UTC |
| `timestamp-precision` | How finely can the sequence be ordered? | smallest recorded interval |

## Root factorization

```text
timestamp-semantics
  := occurrence and time scale
   x arrival at the receiving system
   x calendar fields and clock convention
   x signed difference from UTC
   x smallest recorded interval
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| An occurrence time and a receipt time | time attached to an event record | Inspect where the clock was read. Delayed transmission affects receipt even when event time is fixed. |

## Dependencies and stopping boundary

Temporal organization distinguishes instants and durations. This entry assigns those objects to specific events in a data pipeline. Clock synchronization requires separate evidence.

## Selection procedure

**Worked example** · An event occurs at 01:30 with offset minus four hours. It is logged again at 01:30 with offset minus five hours on the same date.

Convert to 05:30 and 06:30 UTC. Equal wall-clock labels here differ by an hour.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Timestamped log | Resolve the clock convention and the stage being timed. |

## Failure signs

An upload delay is interpreted as a later occurrence of the event.

## Cross-references

- [Instant, Duration, Interval, Deadline, and Schedule](temporal-organization.md)
- [Documentary version and revision lineage](document-revision-lineage.md)
- [Missing data codes and applicable populations](missing-data-codes.md)

## Sources and provenance

- [Working with Time and Timezones](https://www.w3.org/TR/timezone/) · www.w3.org
- [Time & date: Essential concepts](https://www.w3.org/International/articles/definitions-time/index.en) · www.w3.org
- [The RDF Data Cube Vocabulary](https://www.w3.org/TR/vocab-data-cube/) · www.w3.org

The example is synthetic. The choice of distinctions and their application are editorial.
