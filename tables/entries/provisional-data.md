# Provisional data and approval state

Status: candidate anchor entry

## Orientation

A provisional observation can be available while checks and corrections are pending. Approval describes the responsible publisher's review of a particular record or interval. A download date identifies when the data were fetched.

**Which uses can proceed before a data series receives final review?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `provisional-release` | What could change after initial publication? | release time and pending checks |
| `approval-interval` | Which dates have passed review? | reviewed segment and responsible publisher |
| `quality-flag-scope` | Which exceptions apply within an approved series? | qualifier and affected records |
| `revision-notice` | Which published results require reconciliation? | affected values and cause of change |
| `as-retrieved-snapshot` | What did the source report when cited? | retrieval timestamp and recorded status |

## Root factorization

```text
provisional-data
  := release time and pending checks
   x reviewed segment and responsible publisher
   x qualifier and affected records
   x affected values and cause of change
   x retrieval timestamp and recorded status
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Availability and approval | a visible data value | Read the status supplied for the exact interval. Check whether the publisher later revised that interval. |

## Dependencies and stopping boundary

Lineage identifies versions of a document. This inquiry follows approval within a changing dataset. The downstream user's acceptance policy supplies a separate decision.

## Selection procedure

**Worked example** · The header says last reviewed in August. Rows through July show approval while the first two August rows carry a provisional flag.

Quote the July result with its review state. Preserve the flag and retrieval time if August figures appear in a working brief.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Live dashboard | Bind a use to the status of the individual observation when retrieved. |

## Failure signs

The most recent update timestamp becomes the approval date for every row.

## Cross-references

- [Documentary version and revision lineage](document-revision-lineage.md)
- [Dataset documentation and documentation scope](dataset-documentation.md)
- [Observation grain and composite keys](observation-grain.md)

## Sources and provenance

- [Provisional Data Statement - USGS Water Data for the Nation](https://waterdata.usgs.gov/provisional-data-statement/) · waterdata.usgs.gov
- [Shift-Adjusted Ratings — U.S. Geological Survey](https://www.usgs.gov/centers/wyoming-montana-water-science-center/science/shift-adjusted-ratings) · www.usgs.gov

The example is synthetic. The choice of distinctions and their application are editorial.
