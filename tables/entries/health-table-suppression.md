# Suppressed cells in health service reports

Status: candidate anchor entry

## Orientation

A reporting policy can withhold a small count for confidentiality or suppress additional cells to protect the first. A withheld value may exist in the source even when the public table shows no figure. Its interpretation depends on the legend and publication rule.

**What can a blank or masked health count support?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `cell-disclosure-rule` | Which numbers can be displayed under this policy? | conditions governing release of a health count |
| `primary-cell-suppression` | Why was this cell withheld? | direct withholding of a protected value |
| `complementary-suppression` | Which other cells are hidden for protection? | additional masking to protect related cells |
| `display-legend` | What does the mark tell the reader? | meaning assigned to a symbol or blank |
| `publishable-comparison` | Which comparison can be reported at the available level? | conclusion supported without disclosing protected values |

## Root factorization

```text
health-table-suppression
  := conditions governing release of a health count
   x direct withholding of a protected value
   x additional masking to protect related cells
   x meaning assigned to a symbol or blank
   x conclusion supported without disclosing protected values
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| A recorded zero and a withheld count | no visible positive number | Read the release legend and restrict interpretation to the published categories. |

## Dependencies and stopping boundary

Confidentiality explains the duty to protect information. Suppression is a publication choice whose symbols constrain what can be inferred from released health tables.

## Selection procedure

**Worked example** · A district row displays a dash in a column where the legend says figures are withheld. A regional total is published separately.

Describe the district value as withheld. Use the released regional series only for regional comparisons.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Public service table | Retain the release legend and choose a permitted level of aggregation. |

## Failure signs

A masked count becomes a zero in a dashboard trend.

## Cross-references

- [Privacy, Confidentiality, Secrecy, Anonymity, and Disclosure](privacy-confidentiality-secrecy-anonymity-disclosure.md)
- [Dataset documentation and documentation scope](dataset-documentation.md)
- [Missing data codes and applicable populations](missing-data-codes.md)

## Sources and provenance

- [ResDAC, CMS cell size suppression policy](https://www.resdac.org/articles/cms-cell-size-suppression-policy) · www.resdac.org
- [CDC, suppression of rates and counts](https://www.cdc.gov/united-states-cancer-statistics/technical-notes/suppression.html) · www.cdc.gov

The example is synthetic. The choice of distinctions and their application are editorial.
