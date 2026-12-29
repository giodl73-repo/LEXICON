# Archival access restrictions and release dates

Status: candidate anchor entry

## Orientation

A repository may apply restrictions at collection, folder or item level. Identify the authority, extent, duration and route for review. Availability of a descriptive entry gives the reader information about material whose contents may still be closed.

**What limits consultation of this archival material?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `restricted-unit` | Which items does this entry cover? | part of a collection under a limit |
| `restriction-basis` | What instrument or policy sets the condition? | source of the access limit |
| `eligible-researcher` | Who may consult the material now? | reader class named in the policy |
| `opening-event` | What must happen before access changes? | date or decision lifting a limit |
| `access-review` | Who may revisit the decision? | route to reconsider a restriction |

## Root factorization

```text
archival-access-restriction
  := part of a collection under a limit
   x source of the access limit
   x reader class named in the policy
   x date or decision lifting a limit
   x route to reconsider a restriction
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Catalog visibility and consultation | ways to encounter archival material | Compare access to the description with permission to examine the contents. |

## Dependencies and stopping boundary

Confidentiality describes a duty concerning information. An archival restriction sets a consultation rule for a particular unit. Publication and reproduction can have different controls.

## Selection procedure

**Worked example** · A catalog lists all boxes in an architect's papers. Two contain sealed correspondence pending review.

Use the catalog to identify the letters and the review route to establish current access.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Finding aid | Carry folder-level exceptions into the request slip. |

## Failure signs

A collection-level opening date is copied onto every restricted folder.

## Cross-references

- [Privacy, Confidentiality, Secrecy, Anonymity, and Disclosure](privacy-confidentiality-secrecy-anonymity-disclosure.md)
- [Deontic Obligation, Permission, Prohibition, Optionality, Waiver, and Exemption](deontic-obligation-permission-prohibition-optionality-waiver-exemption.md)
- [Information, Data, Record, Schema, Signal, and Noise](information-data-signal-noise.md)
- [Rights statements in collection metadata](rights-metadata.md)

## Sources and provenance

- [ACRL/SAA Joint Statement on Access](https://www.archives.gov/nhprc/administer/access.html) · www.archives.gov
- [Direct Offer Transfer Request Form Guidance](https://www.archives.gov/records-mgmt/accessioning/direct-offer-tr-form-guidance) · www.archives.gov

The example is synthetic. The choice of distinctions and their application are editorial.
