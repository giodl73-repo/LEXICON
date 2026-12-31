# Farm operations, parcels and census units

Status: candidate anchor entry

## Orientation

An agricultural census needs a reporting unit and a rule for inclusion. One operation can manage several parcels. A change in management can change the number of operations while the physical holdings remain intact.

**How many farm operations do these parcels represent?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `farm-eligibility` | Which holdings meet the stated farm definition? | production or other inclusion criterion for the census |
| `operating-unit` | Which pieces belong to one reporting operation? | land and activities under a management arrangement |
| `parcel-inventory` | How many separate land parcels are listed? | physical tracts under review |
| `operator-roster` | Who makes decisions for the reported unit? | people involved in running the operation |
| `operation-continuity` | What links the earlier and later operating units? | splits, mergers and transfers between censuses |

## Root factorization

```text
farm-census-unit
  := production or other inclusion criterion for the census
   x land and activities under a management arrangement
   x physical tracts under review
   x people involved in running the operation
   x splits, mergers and transfers between censuses
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| A parcel count and an operation count | the same agricultural land | Group parcels according to the applicable operating rule and inspect joint or divided management. |

## Dependencies and stopping boundary

Census coverage counts omissions and duplications. The agricultural unit determines what is eligible to be counted once in the first place.

## Selection procedure

**Worked example** · A grower manages three nonadjacent tracts as one enterprise. A fourth tract is leased to a separately managed enterprise.

Under a common-management rule, record two operations and four tracts if both qualify.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Land register | Keep parcel identifiers alongside the reporting operation and year. |

## Failure signs

Three partners listed on one farm return are counted as three independent farms.

## Cross-references

- [Census enumeration and coverage](census-coverage.md)
- [Household and dwelling](household-dwelling.md)
- [Cropping intensity and physical land area](cropping-intensity.md)

## Sources and provenance

- [USDA - National Agricultural Statistics Service - Census of Agriculture - Frequently Asked Questions 2022](https://www.nass.usda.gov/AgCensus/FAQ/2022/) · www.nass.usda.gov
- [National Agricultural Classification Survey - Census of Agriculture — USDA - National Agricultural Statistics Service](https://www.nass.usda.gov/Surveys/Guide_to_NASS_Surveys/NACS/index.php) · www.nass.usda.gov

The example is synthetic. The choice of distinctions and their application are editorial.
