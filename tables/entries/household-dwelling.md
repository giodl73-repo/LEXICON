# Household and dwelling

Status: candidate anchor entry

## Orientation

A dwelling describes living quarters. A household groups people under a declared rule, such as common provision for daily needs or occupancy of the same housing unit. One address can give different counts under different conventions.

**Which people belong to the statistical or administrative unit?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `dwelling-unit` | Which living quarters count as a unit? | physical boundaries and access |
| `housekeeping-unit` | Who shares provision under this rule? | arrangements for pooling daily needs |
| `occupancy-household` | Who occupies the unit at the reference time? | residents assigned to one housing unit |
| `shared-dwelling` | Which occupants keep separate arrangements? | separate groups within a single space |
| `vacancy-status` | How is a unit with no usual occupant treated? | reference date and occupancy test |

## Root factorization

```text
household-dwelling
  := physical boundaries and access
   x arrangements for pooling daily needs
   x residents assigned to one housing unit
   x separate groups within a single space
   x reference date and occupancy test
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Address and household | place of residence | Apply the specified grouping rule before counting households at an address. |

## Dependencies and stopping boundary

Social groups and residency describe relationships and location. Here the governing question is the counting rule linking people to living quarters.

## Selection procedure

**Worked example** · Three unrelated renters share one flat. Two buy and cook food together, while the third buys food separately. A housing-unit count gives one occupied unit.

Apply both conventions to the same roster and label each total. Ask how the survey treats temporarily absent members.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Address directory | Apply explicit grouping rules to a roster at a reference date. |

## Failure signs

An apartment, a family and a household are treated as interchangeable units.

## Cross-references

- [Person, Individual, Social Actor, Group, Community, and Society](person-individual-social-actor-group-community-society.md)
- [Citizenship, Nationality, Residency, Membership, and Political Status](citizenship-nationality-residency-membership-political-status.md)

## Sources and provenance

- [US Census Bureau, household and housing unit definitions](https://www.census.gov/programs-surveys/cps/technical-documentation/subject-definitions.html) · census.gov
- [United Nations, Principles and Recommendations for Population and Housing Censuses, Revision 3](https://unstats.un.org/unsd/demographic-social/Standards-and-Methods/files/Principles_and_Recommendations/Population-and-Housing-Censuses/Series_M67rev3-E.pdf#page=19) · unstats.un.org

The example is synthetic. The comparison is an editorial application of the cited material.
