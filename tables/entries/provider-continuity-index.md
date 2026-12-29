# Usual-provider continuity and visit concentration

Status: candidate anchor entry

## Orientation

A usual-provider measure divides visits to a designated or most frequently seen provider by eligible visits in a period. Defining a provider as an individual or a team can substantially change the result. Visit concentration describes one aspect of continuity.

**How often did a person see the same provider across eligible visits?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `visit-denominator` | Which visits enter this person's calculation? | contact types and observation period |
| `usual-provider-rule` | How was the usual provider selected? | designated or most frequently seen provider |
| `provider-granularity` | What counts as the same provider? | practitioner, team or facility |
| `usual-provider-share` | What share of visits went to the selected provider? | visits to the named provider divided by eligible visits |
| `continuity-interpretation` | Which aspects of continuity remain outside the index? | link between concentration and care experience |

## Root factorization

```text
provider-continuity-index
  := contact types and observation period
   x designated or most frequently seen provider
   x practitioner, team or facility
   x visits to the named provider divided by eligible visits
   x link between concentration and care experience
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Returning to the same team and returning to the same practitioner | contacts at a familiar service | Compare practitioner identifiers within the team before interpreting the visit share. |

## Dependencies and stopping boundary

Care continuity includes information and coordination across people. This index concerns concentration of visits under an identity rule and leaves those other dimensions open.

## Selection procedure

**Worked example** · Four visits occur at the same practice. Three are with practitioner A and one with B.

The most frequent practitioner's share is three quarters. The practice share is one. Both values can describe the same history.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Visit roster | Give the provider unit and denominator before the score. |

## Failure signs

A high visit share is assumed to establish communication between every member of a care team.

## Cross-references

- [Care, Health Service, Provider, Recipient, Pathway, and Continuity](care-health-service-provider-recipient-pathway-continuity.md)
- [Comparative Quantity](comparative-quantity.md)
- [Outpatient visits, people and service lines](outpatient-encounter.md)

## Sources and provenance

- [The association between continuity of care in the community and health outcomes: a population-based study](https://pmc.ncbi.nlm.nih.gov/articles/PMC3424831/) · pmc.ncbi.nlm.nih.gov
- [Personal Continuity and Appropriate Prescribing in Primary Care](https://pmc.ncbi.nlm.nih.gov/articles/PMC10365882/) · pmc.ncbi.nlm.nih.gov

The example is synthetic. The choice of distinctions and their application are editorial.
