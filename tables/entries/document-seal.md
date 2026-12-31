# Seals, impressions and attachment to a document

Status: candidate anchor entry

## Orientation

A seal impression can carry a device and inscription associated with a person or office. A seal matrix creates impressions that may survive apart from the documents they accompanied. The link to a particular act needs its own evidence.

**Can a detached seal establish who issued this deed?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `seal-device` | What design and inscription can be read? | features of the impression |
| `seal-owner` | Which person or office does the device name? | identity represented by the seal |
| `seal-attachment` | What connects the impression to this sheet? | physical or documented association |
| `sealing-act` | Who is recorded as using it on this occasion? | evidence for the individual act |
| `detached-seal` | When did the association become uncertain? | loss of the original attachment |

## Root factorization

```text
document-seal
  := features of the impression
   x identity represented by the seal
   x physical or documented association
   x evidence for the individual act
   x loss of the original attachment
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Seal owner and sealing agent | one device represents an authority | Look for evidence of use on the specific occasion. |

## Dependencies and stopping boundary

An object's provenance can follow a detached impression. The chain must also connect it to the proposed deed. A named device alone cannot identify the hand that applied it.

## Selection procedure

**Worked example** · An office seal and two grants arrive in one box. An older inventory matches the broken cord to the second grant.

Record the inventory link and its limits. Leave the first grant unassigned.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Seal description | Test the attachment independently of the device. |

## Failure signs

A loose impression is assigned to the nearest document in a modern folder.

## Cross-references

- [Provenance and historical custody](object-provenance.md)
- [Organization, Position, Role, Competency, Responsibility, Authority, and Accountability](organization-role-authority.md)
- [Attribution and authentication](art-attribution.md)
- [Scribal hands and changes of copyist](scribal-hand.md)

## Sources and provenance

- [Seals research guide, UK National Archives](https://www.nationalarchives.gov.uk/help-with-your-research/research-guides/seals/) · www.nationalarchives.gov.uk
- [Medieval seals, UK National Archives](https://cdn.nationalarchives.gov.uk/documents/education/medieval-seals.pdf#page=4) · cdn.nationalarchives.gov.uk
- [Handling seals - The National Archives](https://www.nationalarchives.gov.uk/visit/researching-here/handling-documents/handling-seals/) · www.nationalarchives.gov.uk

The example is synthetic. The choice of distinctions and their application are editorial.
