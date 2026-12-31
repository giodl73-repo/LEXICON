# Missing data codes and applicable populations

Status: candidate anchor entry

## Orientation

A data field can be empty because a question was inapplicable, a value was unavailable or a response was withheld. Recovering the reason affects both the denominator for a quality check and what analysts may infer from silence.

**When should an empty field enter a missingness count?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `applicability-filter` | Which records should have a value? | routing condition and record type |
| `nonresponse-code` | Was the item offered without a recorded answer? | eligible item and absent response |
| `structural-omission` | Which branch made a response unnecessary? | reason a field was skipped |
| `withheld-value` | Was a recorded answer suppressed in this release? | known collection and restricted display |
| `code-translation-loss` | Which distinctions disappeared during export? | original code and exported representation |

## Root factorization

```text
missing-data-codes
  := routing condition and record type
   x eligible item and absent response
   x reason a field was skipped
   x known collection and restricted display
   x original code and exported representation
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| A skipped question and an unanswered question | an empty exported cell | Check the questionnaire branch and original response code before counting unanswered items. |

## Dependencies and stopping boundary

A codebook defines the symbols. This entry tests applicability for an individual row. Sampling coverage concerns who could enter the file in the first place.

## Selection procedure

**Worked example** · A bus survey asks car owners how many parking permits they hold. A rider without a car leaves the permit field blank.

Exclude structural skips from item nonresponse. Retain explicit zeroes from owners who lack a permit.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Spreadsheet export | Recover the reason behind an empty cell before counting failures. |

## Failure signs

Every empty cell enters a denominator of people expected to answer.

## Cross-references

- [Dataset documentation and documentation scope](dataset-documentation.md)
- [Sampling frame and coverage error](frame-coverage.md)
- [Facility reporting completeness and true zeroes](facility-reporting-completeness.md)

## Sources and provenance

- [The RDF Data Cube Vocabulary](https://www.w3.org/TR/vocab-data-cube/) · www.w3.org
- [Data Considerations](https://www.epa.gov/n-steps-online/data-considerations) · www.epa.gov

The example is synthetic. The choice of distinctions and their application are editorial.
