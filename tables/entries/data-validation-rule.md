# Data validation rules and exceptions

Status: candidate anchor entry

## Orientation

A validation rule tests recorded values against a specified expectation, such as an allowed set, range or relationship between fields. A failed check can signal an error or a legitimate exception. A pass establishes only the tested property.

**What has a data quality rule actually checked?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `validation-scope` | Where does the rule apply? | records and fields subject to a check |
| `admissible-value` | Which entries are allowed? | value satisfying a format or domain rule |
| `cross-field-condition` | What must agree within the record? | relationship required among fields |
| `validation-severity` | Is the entry blocked or flagged for review? | action associated with a failed check |
| `exception-resolution` | How was the discrepancy explained or corrected? | recorded decision on a flagged value |

## Root factorization

```text
data-validation-rule
  := records and fields subject to a check
   x value satisfying a format or domain rule
   x relationship required among fields
   x action associated with a failed check
   x recorded decision on a flagged value
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Plausible and true values | entries that might survive review | Identify an error that would pass the programmed rule and the external evidence needed to find it. |

## Dependencies and stopping boundary

Requirements verification checks a specification. A data rule applies an explicit test to records and produces a disposition. It cannot certify every untested fact.

## Selection procedure

**Worked example** · A register requires the return date to be no earlier than the loan date. Both dates have been shifted by a month.

The order check passes. The calendar dates still need an independent source.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Quality report | Pair each reported pass with an example of an error the rule would miss. |

## Failure signs

A green format indicator is used as evidence that the event took place.

## Cross-references

- [Requirement, Specification, Verification, and Validation](requirement-specification-verification-validation.md)
- [Policy, Rule, Constraint, Decision, Review, Appeal, and Exception](policy-rule-constraint-decision-exception.md)
- [Dataset documentation and documentation scope](dataset-documentation.md)
- [Record deduplication and the unit to preserve](record-deduplication.md)

## Sources and provenance

- [Eurostat, data validation](https://ec.europa.eu/eurostat/data/data-validation) · ec.europa.eu
- [UNECE, statistical data cleaning for official statistics](https://unece.org/fileadmin/DAM/stats/documents/ece/ces/ge.58/2020/mtg1/SDE2020_Keynote_Vanderloo.pdf#page=13) · unece.org
- [Statistics Canada, guidelines for ensuring data quality](https://www150.statcan.gc.ca/n1/pub/12-539-x/2019001/ensuring-assurer-eng.htm) · www150.statcan.gc.ca

The example is synthetic. The choice of distinctions and their application are editorial.
