# Spiritual care requests and religious affiliation

Status: candidate anchor entry

## Orientation

A record of affiliation describes an association with a tradition. A request for pastoral, spiritual or religious care expresses a present preference. Listening, contact with a particular community and participation in an observance may be requested separately.

**What kind of support did the person ask for?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `stated-affiliation` | Which connection did the person describe? | tradition or community named in the record |
| `pastoral-support-request` | What kind of presence was requested? | wish for listening or companionship |
| `religious-observance-request` | Which observance, if any, did the person ask for? | wish for a particular practice |
| `community-contact-preference` | Whom did the individual ask to see? | person or tradition the individual wants involved |
| `scope-of-the-request` | Which forms of support were actually invited? | limits and current status of the preference |

## Root factorization

```text
spiritual-care-request
  := tradition or community named in the record
   x wish for listening or companionship
   x wish for a particular practice
   x person or tradition the individual wants involved
   x limits and current status of the preference
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| An affiliation and a request for a visit | a reference to a religious tradition | Look for a current expression of preference about a visit and its purpose. |

## Dependencies and stopping boundary

Religious participation describes practice. A request for care identifies what support this individual wants here, including nonreligious pastoral support. Affiliation alone leaves that question open.

## Selection procedure

**Worked example** · A visitor names her community in a survey and later asks for someone to sit and listen. She makes no request for a ceremony.

Record the listening request on its own terms. A specific observance remains unrequested.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Admission preference card | Include the person's own words about desired support. |

## Failure signs

A community label automatically generates a claim that the person asked for a rite.

## Cross-references

- [Consent, Assent, Refusal, Withdrawal, and Revocation](consent-assent-refusal-withdrawal-revocation.md)
- [Secularization and religious change](secularization.md)
- [Interpreting, written translation and interaction](interpreting-translation.md)

## Sources and provenance

- [NHS England, guidance on pastoral, spiritual and religious care](https://www.england.nhs.uk/long-read/nhs-chaplaincy-guidelines-for-nhs-managers-on-pastoral-spiritual-and-religious-care/) · www.england.nhs.uk
- [Chaplaincy referrals — Birmingham Women's and Children's](https://bwc.nhs.uk/chaplaincy-referrals) · bwc.nhs.uk

The example is synthetic. The choice of distinctions and their application are editorial.
