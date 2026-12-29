# Statistical disclosure control and useful outputs

Status: candidate anchor entry

## Orientation

Statistical disclosure control examines whether a proposed output could reveal confidential information about contributors. A review may change the level of detail, apply an approved treatment or restrict access. Check what remains useful and consider the output alongside related releases.

**What protects contributors when a statistical result is shared?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `protected-statistical-unit` | Whose information is represented in the result? | contributor whose information is protected |
| `release-context` | What related releases must the reviewer consider? | other information and users relevant to the review |
| `disclosure-assessment` | What does the designated reviewer conclude? | evaluation of the risk in the proposed output |
| `output-protection` | What change is required before release? | approved treatment or access restriction |
| `utility-review` | What comparisons remain meaningful after the change? | effect of protection on intended analysis |

## Root factorization

```text
statistical-disclosure-control
  := contributor whose information is protected
   x other information and users relevant to the review
   x evaluation of the risk in the proposed output
   x approved treatment or access restriction
   x effect of protection on intended analysis
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Removing names and controlling disclosure | steps taken to protect contributors | Check the proposed statistical output and its release context after direct labels are gone. |

## Dependencies and stopping boundary

Confidentiality identifies a duty. Statistical disclosure control reviews outputs under that duty. Approval of a particular table does not guarantee safety of future combinations.

## Selection procedure

**Worked example** · A review board approves a regional table after detailed categories are combined. The project later prepares a neighborhood appendix.

Send the appendix and its context through the required review. Describe the original table's coarser coverage.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Output review | Keep a record of the exact version cleared and the analytical limits of any treatment. |

## Failure signs

An approval stamp for one table is copied onto every later export.

## Cross-references

- [Privacy, Confidentiality, Secrecy, Anonymity, and Disclosure](privacy-confidentiality-secrecy-anonymity-disclosure.md)
- [Dataset documentation and documentation scope](dataset-documentation.md)
- [Assurance, Assessment, Audit, Certification, and Accreditation](assurance-assessment-audit-certification.md)
- [Access tiers for research data](data-access-tier.md)

## Sources and provenance

- [UK Office for National Statistics, statistical disclosure control](https://www.ons.gov.uk/aboutus/transparencyandgovernance/datastrategy/datapolicies/statisticaldisclosurecontrol) · www.ons.gov.uk
- [UK Data Service, types of access](https://ukdataservice.ac.uk/help/access-policy/types-of-data-access/) · ukdataservice.ac.uk

The example is synthetic. The choice of distinctions and their application are editorial.
