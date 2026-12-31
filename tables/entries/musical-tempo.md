# Tempo and the rate of a stated beat

Status: candidate anchor entry

## Orientation

Tempo describes pace relative to a specified beat unit. A rate in beats per minute requires that unit. Local rates can differ from a whole-performance average even when everyone agrees how to count.

**What does a higher number on a tempo marking mean?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `tempo-unit` | Which beat does the marking name? | unit of the indicated pulse |
| `tempo-window` | Which part of the performance was timed? | interval supporting the estimate |
| `tempo-rate` | How many beats occur per minute? | beat count normalized to time |
| `tempo-change` | How does the pace vary within the span? | pattern of local rates |
| `tempo-indication` | Is the number a direction or a measurement? | status of the reported pace |

## Root factorization

```text
musical-tempo
  := unit of the indicated pulse
   x interval supporting the estimate
   x beat count normalized to time
   x pattern of local rates
   x status of the reported pace
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Tempo and duration | both describe timing | Fix the amount performed and the beat unit before inferring pace from elapsed time. |

## Dependencies and stopping boundary

A performance can omit a passage. Its shorter duration alone cannot show a faster tempo.

## Selection procedure

**Worked example** · A player counts 24 large beats in 20 seconds. Another times only the final ten seconds.

Report 72 large beats per minute for the first window. Mark the second rate as local.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Rehearsal marking | Check the unit and period behind a pace comparison. |

## Failure signs

A number beside a different beat symbol is read as a speed increase.

## Cross-references

- [Instant, Duration, Interval, Deadline, and Schedule](temporal-organization.md)
- [Periodic and Wave Quantity](periodic-wave-quantity.md)
- [Arrangement and adaptation in performance](performance-arrangement.md)
- [Musical pulse and the choice of a beat](musical-pulse.md)

## Sources and provenance

- [Finding the Beat](https://uen.pressbooks.pub/auralskills/chapter/finding-the-beat/) · uen.pressbooks.pub
- [Rhythm, Meter, and Pacing](https://uen.pressbooks.pub/auralskills/chapter/rhythm-meter-pacing/) · uen.pressbooks.pub
- [1.2 Basics of Meter: Tutorial](https://iastate.pressbooks.pub/comprehensivemusicianship/chapter/1-2-basics-of-meter-tutorial/) · iastate.pressbooks.pub

The example is synthetic. The choice of distinctions and their application are editorial.
