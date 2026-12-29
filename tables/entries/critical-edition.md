# Critical edition and editorial apparatus

Status: candidate anchor entry

## Orientation

A critical edition presents a text under a declared editorial method. An apparatus records selected evidence and interventions so readers can inspect the relationship between the edited reading and its witnesses. Different editions can pursue different textual aims.

**What has been reconstructed, and what is independently inspectable?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `editorial-base` | What anchors the edited text? | chosen witness or reconstructed starting point |
| `edited-lemma` | What wording is printed at this point? | adopted reading and locus |
| `apparatus-entry` | Which competing readings are reported? | witness references and alternatives |
| `conjectural-emendation` | Where does an editor supply a reading beyond the surviving evidence? | proposed repair and justification |
| `editorial-normalization` | Which distinctions disappear by design? | declared policy and suppressed differences |

## Root factorization

```text
critical-edition
  := chosen witness or reconstructed starting point
   x adopted reading and locus
   x witness references and alternatives
   x proposed repair and justification
   x declared policy and suppressed differences
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Witness reading and editorial reconstruction | wording on the printed page | Trace the displayed word to an attestation or an explicit editorial intervention. |

## Dependencies and stopping boundary

Versioning identifies the edition and evidence classifies support. This entry examines the editorial decisions that turn a set of witnesses into a readable text.

## Selection procedure

**Worked example** · An editor supplies a damaged date from an itinerary. The main text prints the year, while an apparatus marks it as conjectural.

Compare the printed reading with the cited witness and the editorial policy. Preserve the conjecture marker when using the date as evidence.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Reading edition | Trace a printed choice through recorded variants and interventions. |

## Failure signs

A conjectural date is cited as wording present in the original witness.

## Cross-references

- [Identity, Namespace, Naming, Classification, and Versioning](identity-naming-classification-versioning.md)
- [Claim and Evidence](claim-evidence.md)

## Sources and provenance

- [13 Critical Apparatus - The TEI Guidelines](https://tei-c.org/release/doc/tei-p5-doc/en/html/TC.html) · tei-c.org
- [Folger Shakespeare Library, editing Henry V](https://www.folger.edu/explore/shakespeares-works/henry-v/an-introduction-to-this-text/) · folger.edu

The example is synthetic. The comparison is an editorial application of the cited material.
