# Access tiers for research data

Status: candidate anchor entry

## Orientation

A repository can offer different versions through open, registered or controlled arrangements. User eligibility, purpose, environment and output checks may all matter. Read the conditions attached to the particular release before extending an approval to a related file.

**Which access arrangement applies to this version of the data?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `access-category` | Which access route is named? | repository route assigned to the object |
| `user-eligibility` | Who may apply for this version? | conditions on the applicant |
| `approved-purpose` | Which project is covered? | uses authorized by the agreement |
| `access-environment` | Where may this material be examined? | place or system in which use is permitted |
| `output-clearance` | What must be reviewed before sharing? | requirements before results can leave the setting |

## Root factorization

```text
data-access-tier
  := repository route assigned to the object
   x conditions on the applicant
   x uses authorized by the agreement
   x place or system in which use is permitted
   x requirements before results can leave the setting
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Access and onward publication | ways a researcher can use a resource | Find separate terms for reading a file and publishing derived results. |

## Dependencies and stopping boundary

Authorization is a decision granting a specified action. A tier describes a bundle of conditions for a class of use. A tier label alone cannot decide an individual request.

## Selection procedure

**Worked example** · A public summary and a controlled research file share a study title. A researcher can read the summary immediately.

Check the research file's own route and project conditions before treating it as available.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Repository guide | Check the version, applicant, project and setting as separate fields in the access note. |

## Failure signs

A license for the catalog page is recorded as access to the underlying research file.

## Cross-references

- [Access, Permission, Authorization, and Entitlement](access-permission-authorization-entitlement.md)
- [Privacy, Confidentiality, Secrecy, Anonymity, and Disclosure](privacy-confidentiality-secrecy-anonymity-disclosure.md)
- [Dataset documentation and documentation scope](dataset-documentation.md)
- [Confidential sources and terms of attribution](source-confidentiality.md)

## Sources and provenance

- [UK Data Service, types of access](https://ukdataservice.ac.uk/help/access-policy/types-of-data-access/) · ukdataservice.ac.uk
- [UK Data Service, access conditions](https://ukdataservice.ac.uk/find-data/access-conditions/) · ukdataservice.ac.uk

The example is synthetic. The choice of distinctions and their application are editorial.
