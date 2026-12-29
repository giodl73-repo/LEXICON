# Musical meter and recurring groups of beats

Status: candidate anchor entry

## Orientation

Meter organizes beats and their divisions into recurring groups. Six equal units can support two groups of three or three groups of two. Accents, movement and written indications can favor different organizations.

**Do six subdivisions form two beats or three?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `metrical-beat` | Which pulse receives the main count? | beat level in the grouping |
| `beat-division` | How many equal parts fall within a beat? | subdivision pattern |
| `beat-group` | Which beats make a larger unit? | recurring metrical group |
| `metrical-accent` | Which positions carry expected emphasis? | pattern of stronger positions |
| `meter-reading` | What evidence favors this organization? | alignment of cues with the grouping |

## Root factorization

```text
musical-meter
  := beat level in the grouping
   x subdivision pattern
   x recurring metrical group
   x pattern of stronger positions
   x alignment of cues with the grouping
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Compound duple and simple triple | six equal divisions per group | Ask which units carry two main beats and which carry three. |

## Dependencies and stopping boundary

Poetic meter also patterns emphasis but uses its own units. A repeated accent can work against the musical meter.

## Selection procedure

**Worked example** · A rehearsal counts two sweeping gestures across six small pulses. Each gesture takes three.

That instruction selects compound duple grouping for this exercise. Six pulses alone would leave another reading.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Count of subdivisions | Compare alternative beat hierarchies over an unchanged span. |

## Failure signs

A group of six automatically becomes six main beats.

## Cross-references

- [Verse meter and rhythmic realization](meter-rhythm.md)
- [Pattern, Regularity, Motif, Template, and Pattern Formation](pattern-regularity-motif-template-pattern-formation.md)
- [Improvisation and performance convention](improvisation-convention.md)
- [Musical pulse and the choice of a beat](musical-pulse.md)

## Sources and provenance

- [Meter, Music Theory for the 21st-Century Classroom](https://musictheory.pugetsound.edu/mt21c/meter.html) · musictheory.pugetsound.edu
- [1.2 Basics of Meter: Tutorial](https://iastate.pressbooks.pub/comprehensivemusicianship/chapter/1-2-basics-of-meter-tutorial/) · iastate.pressbooks.pub
- [Choosing a Meter](https://uen.pressbooks.pub/auralskills/chapter/choosing-a-meter/) · uen.pressbooks.pub

The example is synthetic. The choice of distinctions and their application are editorial.
