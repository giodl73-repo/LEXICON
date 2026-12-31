# Liturgical octaves and the length of a feast

Status: candidate anchor entry

## Orientation

In the Roman Catholic calendar an octave extends the celebration of certain feasts across eight days, counting the feast itself. Easter also names a longer season. Several uses of the same name can therefore overlap without sharing an end date.

**How can a festival last eight days inside a longer season?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `octave-anchor` | Which feast begins the count? | opening celebration |
| `inclusive-count` | Is the opening day counted? | ordinal convention for the span |
| `octave-close` | Which day completes the eight? | closing point of the octave |
| `festival-season` | Which longer cycle contains the days? | wider liturgical period |
| `observance-label` | Which span does the local record name? | scope of a festival heading |

## Root factorization

```text
liturgical-octave
  := opening celebration
   x ordinal convention for the span
   x closing point of the octave
   x wider liturgical period
   x scope of a festival heading
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Octave and season | the same feast can name both | Locate the endpoint supplied by the calendar for each span. |

## Dependencies and stopping boundary

An appointed reading can identify a particular day. It cannot alone define the length of the whole season. Traditions use different calendars.

## Selection procedure

**Worked example** · A fictional parish labels a Sunday day one. The next Sunday is also a festival day in a longer season.

Counting inclusively puts the second Sunday at day eight. The season can continue after the octave.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Festival date | Recover the several spans that share an opening day. |

## Failure signs

Eight days are added after the opening feast to locate the eighth day.

## Cross-references

- [Religious calendar and observance cycle](religious-calendar.md)
- [Instant, Duration, Interval, Deadline, and Schedule](temporal-organization.md)
- [Lectionary selections and reading cycles](lectionary-selection.md)
- [Vigils and the celebration that follows](liturgical-vigil.md)

## Sources and provenance

- [Liturgical Year and Calendar, USCCB](https://www.usccb.org/prayer-worship/liturgical-year) · www.usccb.org
- [Easter, USCCB](https://www.usccb.org/prayer-worship/liturgical-year/easter) · www.usccb.org

The example is synthetic. The choice of distinctions and their application are editorial.
