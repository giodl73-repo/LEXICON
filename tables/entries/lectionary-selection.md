# Lectionary selections and reading cycles

Status: candidate anchor entry

## Orientation

A lectionary assigns readings to occasions under a particular cycle. A selection may begin or end within a chapter, omit intervening verses or permit an alternative. The assignment connects a passage to an occasion without changing the source book's standing.

**Which part of a source is assigned to this service?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `lectionary-cycle` | Which cycle applies to this service? | sequence of readings across dates or years |
| `appointed-reading` | Which passage is assigned in that cycle? | selection named for the occasion |
| `reading-boundaries` | Which portions of the source enter the reading? | start, end and internal omissions |
| `lectionary-alternative` | Which choice does the schedule leave open? | other reading allowed for this occasion |
| `local-reading-record` | What did this community use at that service? | evidence for the passage actually read |

## Root factorization

```text
lectionary-selection
  := sequence of readings across dates or years
   x selection named for the occasion
   x start, end and internal omissions
   x other reading allowed for this occasion
   x evidence for the passage actually read
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| An assigned selection and a complete source chapter | a reference to the same source | Compare the selected ranges with the chapter boundaries and check for omissions and alternatives. |

## Dependencies and stopping boundary

Canonical standing concerns a work's recognized place in a tradition. A lectionary supplies a selection and timing rule. Another tradition's cycle must be read on its own terms.

## Selection procedure

**Worked example** · A fictional schedule appoints paragraphs one to three and seven to nine from a longer account. A printed leaflet gives only the chapter title.

Use the range list to reconstruct the assignment. The heading alone does not show that paragraphs four to six were read.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Service calendar | Give the cycle, occasion and exact limits of the assigned passage. |

## Failure signs

An omitted section of a scheduled reading is described as excluded from the tradition's canon.

## Cross-references

- [Scripture, canon, and apocrypha](scripture-canon.md)
- [Religious calendar and observance cycle](religious-calendar.md)
- [Liturgical rubrics, spoken text and permitted variation](liturgical-rubric.md)

## Sources and provenance

- [USCCB, questions about the lectionary](https://www.usccb.org/faq/questions-about-lectionary) · www.usccb.org
- [Church of England, lectionary rules](https://www.churchofengland.org/liturgy/common-worship/lectionary-and-calendar/lectionary-rules) · www.churchofengland.org

The example is synthetic. The choice of distinctions and their application are editorial.
