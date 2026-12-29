# The daily office and appointed times of prayer

Status: candidate anchor entry

## Orientation

The Roman Catholic Liturgy of the Hours organizes prayer through named offices associated with parts of the day. Evening Prayer, also called Vespers, has an appointed structure. Other evening devotions can occur at a similar hour.

**Does a gathering at dusk belong to the Liturgy of the Hours?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `office-name` | What office does the record specify? | name within the daily cycle |
| `office-time` | Which part of the day is associated with it? | appointed time in the sequence |
| `office-order` | What pattern identifies the office? | ordered elements in the service |
| `office-occasion` | Which date or feast supplies the texts? | calendar context for the selection |
| `office-observation` | Does the record describe a plan or a gathering? | evidence of celebration |

## Root factorization

```text
daily-office
  := name within the daily cycle
   x appointed time in the sequence
   x ordered elements in the service
   x calendar context for the selection
   x evidence of celebration
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Vespers and evening devotion | prayer takes place late in the day | Check the named office and order of service before classifying a diary entry. |

## Dependencies and stopping boundary

A prayer can be described by its mode of address. Identifying an office needs its place in a cycle. Similar titles can refer to different traditions.

## Selection procedure

**Worked example** · A visitor notes prayer at dusk and a program records a private meditation just after Evening Prayer.

Preserve two records until the visitor's note can be linked to either gathering.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Timetable | Identify the service without relying on clock time alone. |

## Failure signs

Every evening meeting at the chapel is filed under Vespers.

## Cross-references

- [Prayer and devotional address](prayer-devotional-address.md)
- [Lectionary selections and reading cycles](lectionary-selection.md)
- [Liturgical rubrics, spoken text and permitted variation](liturgical-rubric.md)
- [Monastic common life and the division of work](monastic-common-life.md)

## Sources and provenance

- [Evening Prayer (Vespers), USCCB](https://www.usccb.org/prayer-and-worship/liturgy-of-the-hours/evening-prayer) · www.usccb.org
- [Other Liturgical Celebrations](https://www.usccb.org/resources/guidelines-publication-liturgical-books.pdf#page=41) · www.usccb.org

The example is synthetic. The choice of distinctions and their application are editorial.
