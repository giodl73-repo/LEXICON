# Voter turnout and the participation base

Status: candidate anchor entry

## Orientation

Turnout combines a record of voting with a population taken at a particular time. A register can change even when the resident population hardly moves. Some statistical series use voting-age population as an alternative base, including people who may be ineligible.

**Which population supplies the denominator of a turnout rate?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `turnout-numerator` | Does the series count voters or only valid selections? | people or ballots counted as participating |
| `registration-base` | Which version of the register supplies the base? | eligible names on the specified roll |
| `voting-age-base` | Does the estimate distinguish age from eligibility? | resident population above the age limit |
| `turnout-reference-round` | Which ballot round produced these totals? | event and round covered by both totals |
| `participation-trend` | Can changes in the register explain the direction of the rate? | change under a common convention |

## Root factorization

```text
voter-turnout
  := people or ballots counted as participating
   x eligible names on the specified roll
   x resident population above the age limit
   x event and round covered by both totals
   x change under a common convention
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Turnout and vote share | proportions from the same election | Identify whether the denominator includes people who never voted. |

## Dependencies and stopping boundary

Census coverage helps evaluate a population estimate. Turnout additionally needs a participation convention and a matching event. A rate alone cannot establish enthusiasm.

## Selection procedure

**Worked example** · An island records 600 ballots on a roll of 800. The resident population of voting age is 1,000.

Report 75 percent of the roll and 60 percent of the age group, preserving the labels.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Published election return | Reconstruct the rate once for each plausible base. |

## Failure signs

A rise after register cleaning is described as an increase in the number of voters.

## Cross-references

- [Political Representation, Constituency, Mandate, Delegation, and Election](political-representation-constituency-mandate-delegation-election.md)
- [Census enumeration and coverage](census-coverage.md)
- [Comparative Quantity](comparative-quantity.md)
- [Ballot validity and contest-level vote counting](ballot-validity.md)

## Sources and provenance

- [Voter Turnout Database](https://www.idea.int/data-tools/data/voter-turnout-database) · www.idea.int
- [International IDEA, definitions used in the turnout series](https://www.idea.int/sites/default/files/publications/voter-turnout-since-1945.pdf#page=120) · www.idea.int
- [Glossary of Election Terms](https://www.eac.gov/sites/default/files/Glossary_of_Election_Terms_EAC.pdf#page=19) · www.eac.gov

The example is synthetic. The choice of distinctions and their application are editorial.
