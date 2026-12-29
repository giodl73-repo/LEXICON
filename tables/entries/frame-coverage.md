# Sampling frame and coverage error

Status: candidate anchor entry

## Orientation

Coverage analysis compares a sampling list or other access mechanism with the population a study intends to reach. A missing unit has no route into the frame. A nonresponding unit may have had a valid route and been selected.

**Who could enter a sample before any draw occurred?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `frame-omission` | Who could never be drawn under this design? | target units without a selection route |
| `frame-overcoverage` | Which listed units are ineligible? | out-of-scope units on the list |
| `frame-multiplicity` | Who has several chances of being selected? | selection routes per target unit |
| `frame-timing` | Which changes occurred between listing and selection? | list date against reference date |
| `coverage-adjustment` | How is any correction for missing units supported? | auxiliary evidence and assumptions |

## Root factorization

```text
frame-coverage
  := target units without a selection route
   x out-of-scope units on the list
   x selection routes per target unit
   x list date against reference date
   x auxiliary evidence and assumptions
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Undercoverage and nonresponse | missing observations | Check eligibility and frame presence before looking for a failed contact. |

## Dependencies and stopping boundary

Sampling and generalization own the definition of a sampling frame. This entry diagnoses defects in the correspondence between units and selection routes before estimation.

## Selection procedure

**Worked example** · A renter survey draws addresses from utility accounts. Some buildings use one master account. Repeated reminders only reach the account holders.

Map accounts to dwellings and occupants. Distinguish missing renters from selected renters who declined to respond.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Contact log | Locate exclusion before any attempt to contact a selected unit. |

## Failure signs

Repeated attempts to contact listed people are credited with reaching unlisted people.

## Cross-references

- [Population, Sample, Estimand, Estimate, and Generalization](sampling-generalization.md)
- [Collection Identity, Membership, Arrangement, and Completeness](collection-identity-membership-arrangement-completeness.md)

## Sources and provenance

- [3.5.3 Non-sampling error](https://www150.statcan.gc.ca/n1/edu/power-pouvoir/ch6/nse-endae/5214806-eng.htm) · www150.statcan.gc.ca
- [Coverage and frames](https://www150.statcan.gc.ca/n1/pub/12-539-x/2009001/coverage-couverture-eng.htm) · www150.statcan.gc.ca

The example is synthetic. The comparison is an editorial application of the cited material.
