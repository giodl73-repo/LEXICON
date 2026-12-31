# Issue numbering and calendar designations

Status: candidate anchor entry

## Orientation

Enumeration assigns a number or other sequence label. Chronology identifies a date or period. A publisher can combine two numbers in one physical issue, skip a number or restart numbering. Holdings need both the designations and the units actually present.

**Is an issue missing when two numbers share one cover?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `numbering-run` | Which numbering series is current? | volume and sequence being followed |
| `issue-ordinal` | Which number or range is printed? | enumeration on the item |
| `issue-chronology` | Which period does the issue represent? | printed date or span |
| `combined-issue` | Do several labels belong to one item? | link between numbers and physical parts |
| `holdings-gap` | Which expected designation is unaccounted for? | gap after reconciling the sequence |

## Root factorization

```text
serial-enumeration
  := volume and sequence being followed
   x enumeration on the item
   x printed date or span
   x link between numbers and physical parts
   x gap after reconciling the sequence
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Unheld issue and unissued number | a number has no separate volume on the shelf | Compare the publisher's issue history with the library's holdings. |

## Dependencies and stopping boundary

Serialization concerns installments of a work. A serial issue can contain many works and carry several dates. Calendar labels need not be publication dates.

## Selection procedure

**Worked example** · A library holds three objects numbered 1, 2–3 and 4 for a volume.

Record four represented numbers and three physical issues after verifying the combined label.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Holdings statement | Reconcile numbers, dates and physical copies separately. |

## Failure signs

One missing object is inferred from the difference between labels and copies.

## Cross-references

- [Serialization and installment](serialization.md)
- [Collection Identity, Membership, Arrangement, and Completeness](collection-identity-membership-arrangement-completeness.md)
- [Instant, Duration, Interval, Deadline, and Schedule](temporal-organization.md)
- [Serial title changes and continuity of a run](serial-title-change.md)

## Sources and provenance

- [CONSER, numbering](https://www.loc.gov/aba/pcc/conser/CCM/Module8.pdf#page=3) · www.loc.gov
- [MARC holdings data, Library of Congress](https://www.loc.gov/marc/holdings/hd853878.html) · www.loc.gov
- [Captions and pattern data, Library of Congress](https://loc.gov/aba/pcc/conser/conserhold/guidelines5.html) · loc.gov

The example is synthetic. The choice of distinctions and their application are editorial.
