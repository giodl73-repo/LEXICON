# Serial title changes and continuity of a run

Status: candidate anchor entry

## Orientation

A serial can alter its presentation, title or publishing body over time. Cataloging rules distinguish major changes from variations that can remain on one description. Numbering can continue even when separate descriptions need a link.

**When does a changed masthead call for a separate serial record?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `serial-identity` | Which publication is being followed? | continuing resource under review |
| `title-source` | Where is the title taken from? | authorized source within each issue |
| `title-rule` | What kind of change triggers a new description? | cataloging convention being applied |
| `title-history` | What links earlier and later descriptions? | preceding and succeeding relationships |
| `serial-variation` | Which differences can stay in one record? | minor or transient variation |

## Root factorization

```text
serial-title-change
  := continuing resource under review
   x authorized source within each issue
   x cataloging convention being applied
   x preceding and succeeding relationships
   x minor or transient variation
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Title continuity and numerical continuity | successive issues can be numbered together | Apply the chosen title rule independently of uninterrupted numbering. |

## Dependencies and stopping boundary

A name authority separates similar names. Serial identity also requires issue evidence and a cataloging framework. A cover redesign alone is inconclusive.

## Selection procedure

**Worked example** · A bulletin keeps its numbering and changes the wording in a banner. The prescribed title source inside retains the old wording.

Check the rule for the prescribed source before treating the banner as a successor publication.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Masthead transcription | Track the source of the title through the run. |

## Failure signs

A new logo creates a break in the publication history.

## Cross-references

- [Serialization and installment](serialization.md)
- [Authority record and name disambiguation](name-authority-control.md)
- [Documentary version and revision lineage](document-revision-lineage.md)
- [Issue numbering and calendar designations](serial-enumeration.md)

## Sources and provenance

- [CONSER, introduction to serial works](https://www.loc.gov/aba/pcc/conser/CCM/Module1.pdf#page=5) · www.loc.gov
- [Presentation guidelines for serial publications, Library of Congress](https://www.loc.gov/issn/whats.html) · www.loc.gov
- [What is an ISSN ?, ISSN](https://www.issn.org/faq/what-is-an-issn/) · www.issn.org
- [ISSN Manual](https://www.issn.org/wp-content/uploads/2025/05/Manual-ISSN_ENG-marc21_May2025.pdf#page=80) · www.issn.org

The example is synthetic. The choice of distinctions and their application are editorial.
