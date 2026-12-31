# Authority record and name disambiguation

Status: candidate anchor entry

## Orientation

An authority record brings together labels used for an entity within a cataloging practice. One person can write under several names, and a single spelling can refer to several people. A preferred heading is a choice for access within a catalog.

**Which records refer to the same named entity?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `authorized-access-point` | Which label files the record here? | preferred form under a catalog rule |
| `variant-access-point` | Which other forms lead back to the heading? | alternate written or spoken label |
| `name-collision` | Who else uses this name? | shared string and separate identities |
| `authority-qualifier` | What evidence distinguishes the candidates? | dates, occupations or affiliations |
| `authority-link` | Which asserted identity would a cross-catalog link connect? | identifier and source vocabulary |

## Root factorization

```text
name-authority-control
  := preferred form under a catalog rule
   x alternate written or spoken label
   x shared string and separate identities
   x dates, occupations or affiliations
   x identifier and source vocabulary
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Variant and namesake | similar spelling | Corroborate the link with a dated activity or work before merging records. |

## Dependencies and stopping boundary

Use identity and naming for general namespaces and the person entry for agency. This owner handles access points and disambiguation evidence in descriptive catalogs.

## Selection procedure

**Worked example** · Two illustrators publish as M. Vale. The earlier catalog lists a coastal studio. An interview identifies the later illustrator's full name and date of birth.

Resolve the works individually. Keep an unattributed drawing open if neither biography supplies a link.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Name index | Test whether a shared label belongs to one identity or several. |

## Failure signs

A matching initial overrides incompatible life dates.

## Cross-references

- [Identity, Namespace, Naming, Classification, and Versioning](identity-naming-classification-versioning.md)
- [Person, Individual, Social Actor, Group, Community, and Society](person-individual-social-actor-group-community-society.md)

## Sources and provenance

- [What is an Authority Record? - Ask a Librarian](https://ask.loc.gov/catalog-feedback/faq/428155) · ask.loc.gov
- [NACO Participants' Manual](https://www.loc.gov/aba/pcc/naco/documents/NACOParticipantsManual.pdf#page=17) · loc.gov

The example is synthetic. The comparison is an editorial application of the cited material.
