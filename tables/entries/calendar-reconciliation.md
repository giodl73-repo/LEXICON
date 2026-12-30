# The date in a traveler’s record

Status: candidate anchor entry

## Orientation

A clock face repeats. A date depends on which cycle a record counts and which local calendar it uses. In Jules Verne’s account, Phileas Fogg travels east around the world. The daily advances of local solar time add to a day. Passepartout’s watch keeps London time but lacks a date display. Its hands cannot reveal the missed day adjustment.

**How can the clock be right when the traveler is a day early?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `home-reference` | Where and by what convention is the home date kept? | reference calendar |
| `travel-direction` | Which way has the observer moved around the globe? | sign of travel |
| `accumulated-cycle` | How many complete turns of the daily cycle separate the counts? | day offset |
| `display-resolution` | Does the instrument record the date as well as the hour? | information on the dial |
| `dated-crosscheck` | Which independent dated event can settle the discrepancy? | calendar witness |

## Root factorization

```text
calendar-reconciliation
  := reference calendar
   x sign of travel
   x day offset
   x information on the dial
   x calendar witness
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Matching clock time and matching date | two displays can agree on the hour | Compare a dated entry at the same place, then normalize each record’s calendar convention. A repeating dial can agree across whole days. |

## Dependencies and stopping boundary

The novel illustrates a dating problem. Its solution is not evidence for a particular expedition. Historical records can also differ because of calendar reforms or when a community begins its day.

## Selection procedure

**Worked example** · An eastbound ship’s running count is one day ahead of its home port after a circuit. The logs agree on the hour.

At four minutes per degree, a full 360 degrees gives 1,440 minutes. Check whether the traveling count ever subtracted the extra day before reconciling the logs.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Travel chronology | Identify which witness can determine a day that is invisible on a clock face. |

## Failure signs

A historian treats identical hour readings as a guarantee that the dates agree.

## Cross-references

- [Event time, record time and time-zone offset](timestamp-semantics.md)
- [Travel accounts and reported encounters](travel-testimony.md)
- [Primary source and later account](historical-source-role.md)
- [Censorship and the evidence of an editorial demand](publishing-censorship.md)

## Sources and provenance

- [Jules Verne, Around the World in Eighty Days, chapter 37](https://www.gutenberg.org/files/103/103-h/103-h.htm) · www.gutenberg.org
- [University of South Florida, chapter 37 of Verne’s novel](https://etc.usf.edu/lit2go/55/around-the-world-in-80-days/1082/chapter-37-in-which-it-is-shown-that-phileas-fogg-gained-nothing-by-his-tour-around-the-world-unless-it-were-happiness/) · etc.usf.edu
- [Yale, citing Old Style dates](https://rbc-cataloging-manual.beinecke.library.yale.edu/citing-old-style-dates) · rbc-cataloging-manual.beinecke.library.yale.edu
- [University of Hawaiʻi, locating points on a globe](https://www.manoa.hawaii.edu/exploringourfluidearth/physical/world-ocean/locating-points-globe) · www.manoa.hawaii.edu

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
