# Census enumeration and coverage

Status: candidate anchor entry

## Orientation

Enumeration aims to count each eligible unit under a specified residence and date rule. Omissions and erroneous additions can offset one another in a total while changing which groups appear in the result.

**Who enters a population count and who is missed?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `census-universe` | Which people or dwellings belong in this count? | eligible units and reference date |
| `residence-rule` | Where should a person with several addresses be counted? | location assignment for each person |
| `enumeration-omission` | Who was missed altogether? | eligible units absent from returns |
| `duplicate-enumeration` | Which records count someone more than once? | multiple records for the same eligible unit |
| `net-coverage-error` | What imbalance remains after errors in opposite directions? | estimated count relative to the target |

## Root factorization

```text
census-coverage
  := eligible units and reference date
   x location assignment for each person
   x eligible units absent from returns
   x multiple records for the same eligible unit
   x estimated count relative to the target
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Net difference and gross mistakes | difference from an intended count | Inspect omissions and duplicates separately before interpreting a small net error. |

## Dependencies and stopping boundary

Sampling owns inference from a subset. This entry asks how an attempted full enumeration accounts for each unit and its location.

## Selection procedure

**Worked example** · A block has ten eligible residents. One moves between two homes and appears twice. Another is missing. The return still lists ten people.

Use an independent roster and the residence rule to check each match. Record unresolved matches and uncertainty in the comparison roster.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Population total | Reconcile omissions, duplications and assignments at the unit level. |

## Failure signs

A correct total is accepted as evidence that every eligible person was counted once.

## Cross-references

- [Population, Sample, Estimand, Estimate, and Generalization](sampling-generalization.md)
- [Collection Identity, Membership, Arrangement, and Completeness](collection-identity-membership-arrangement-completeness.md)

## Sources and provenance

- [US Census Bureau, definitions for coverage measurement](https://www2.census.gov/programs-surveys/decennial/coverage-measurement/stage-coverage_measurement/definitions/index.html) · www2.census.gov
- [United Nations, Principles and Recommendations for Population and Housing Censuses, Revision 3](https://unstats.un.org/unsd/demographic-social/Standards-and-Methods/files/Principles_and_Recommendations/Population-and-Housing-Censuses/Series_M67rev3-E.pdf#page=19) · unstats.un.org

The example is synthetic. The comparison is an editorial application of the cited material.
