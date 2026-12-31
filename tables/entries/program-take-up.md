# Program eligibility and take-up

Status: candidate anchor entry

## Orientation

Eligibility describes who meets a program's conditions. Take-up compares recipients with an eligible population over an aligned period. Applications, approvals and actual delivery mark different stages, and eligibility itself may need estimation.

**Who qualifies and who actually uses a service?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `program-eligibility` | Who qualifies under the stated conditions? | rule version, population and period |
| `application-initiation` | Who reaches the first application step? | eligible people starting a request |
| `award-decision` | Which requests result in a grant? | approved cases and decision date |
| `benefit-receipt` | Who receives the specified benefit? | actual transfer or service use |
| `eligible-nonparticipation` | Who remains outside delivery and why might that happen? | eligible people without receipt |

## Root factorization

```text
program-take-up
  := rule version, population and period
   x eligible people starting a request
   x approved cases and decision date
   x actual transfer or service use
   x eligible people without receipt
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Approval rate and take-up | count of successful cases | Use applicants for an approval fraction and eligible units for a take-up fraction. |

## Dependencies and stopping boundary

Sampling owns generalization. This entry reconstructs a program's specific path from qualifying through delivery and identifies the denominator for each transition.

## Selection procedure

**Worked example** · A service estimates 200 eligible households, receives 100 applications and approves 90. Eighty households receive support within the year. With aligned household records the two percentages are 90% and 40%.

Verify that receipt refers to the same period and units. Report uncertainty in the estimate of all eligible households.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Processing dashboard | Align the stage reached with the eligible population and period. |

## Failure signs

A high approval rate among applicants hides a low rate of receipt among eligible people.

## Cross-references

- [Public Policy, Program, Service, Regulation, and Implementation](public-policy-program-service-regulation-implementation.md)
- [Population, Sample, Estimand, Estimate, and Generalization](sampling-generalization.md)

## Sources and provenance

- [Non-take‑up and the digital transformation of social programmes in OECD countries: Modernising Access to Social Protection · OECD](https://www.oecd.org/en/publications/modernising-access-to-social-protection_af31746d-en/full-report/component-5.html) · oecd.org
- [Citizen participation: Why and when to involve citizens?: OECD Guidelines for Citizen Participation Processes · OECD](https://www.oecd.org/en/publications/oecd-guidelines-for-citizen-participation-processes_f765caf6-en/full-report/component-5.html) · oecd.org

The example is synthetic. The comparison is an editorial application of the cited material.
