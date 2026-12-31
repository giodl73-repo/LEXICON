# Record linkage, false links and missed links

Status: candidate anchor entry

## Orientation

Record linkage assigns records to the entities they represent. A false link joins different people. A missed link leaves records for one person separate. The share of records linked says little about which errors occurred unless matches and nonmatches are checked.

**How reliably do joined records refer to the same person?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `link-target` | What must two records have in common to be a true pair? | identity relation sought across files |
| `false-link` | Which accepted pairs refer to different people? | records joined across different entities |
| `missed-link` | Which related records failed to join? | true pairs left apart |
| `link-precision` | How often is an accepted match correct? | true links among accepted pairs |
| `link-recall` | Which fraction of the true pairs was found? | accepted links among true pairs |

## Root factorization

```text
record-linkage-quality
  := identity relation sought across files
   x records joined across different entities
   x true pairs left apart
   x true links among accepted pairs
   x accepted links among true pairs
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| High linkage rate and accurate linkage | many accepted pairs | Compare accepted and missed pairs with a suitable validation set before interpreting coverage. |

## Dependencies and stopping boundary

An identifier supplies a key. Linkage quality evaluates the resulting correspondence, including records without shared keys and errors in accepted matches.

## Selection procedure

**Worked example** · A fictional review set contains 100 true pairs. A method accepts 90 pairs including five false matches.

There are 85 true links and 15 missed links. Precision is 85 over 90 and recall is 85 over 100.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Joined register | Document the comparison set and report both types of error. |

## Failure signs

A near-complete join is called accurate without examining false matches.

## Cross-references

- [Identity, Namespace, Naming, Classification, and Versioning](identity-naming-classification-versioning.md)
- [Census enumeration and coverage](census-coverage.md)
- [People and pathways on a waiting list](waiting-pathway-count.md)

## Sources and provenance

- [ONS, developing standard tools for data linkage](https://www.ons.gov.uk/methodology/methodologicalpublications/generalmethodology/onsworkingpaperseries/developingstandardtoolsfordatalinkagefebruary2021) · www.ons.gov.uk
- [Data linkage and matching policy - Office for National Statistics](https://www.ons.gov.uk/aboutus/transparencyandgovernance/datastrategy/datapolicies/datalinkageandmatchingpolicy) · www.ons.gov.uk
- [CDC, patient-level deduplication practices](https://www.cdc.gov/iis/media/pdfs/2025/02/De-Duplication_Best_Practices_Report.pdf#page=27) · www.cdc.gov

The example is synthetic. The choice of distinctions and their application are editorial.
