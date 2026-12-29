# Data citation, versions and subsets

Status: candidate anchor entry

## Orientation

A citation to a changing collection should allow a reader to identify the data used for a claim. A release identifier, a dated snapshot or an archived selection can serve different parts of that task. Record a selection rule when the result refers to only part of a release.

**Which state of a changing dataset supplied the cited result?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `cited-dataset` | Which dataset is intended? | collection supplying the evidence |
| `release-designation` | Which state did the author use? | version or archived state cited |
| `subset-specification` | What filters or partition identify the subset? | selection defining the records used |
| `retrieval-date` | When was this data state consulted? | date of the recorded access |
| `version-relationship` | Which earlier or later issue changes this one? | link between related releases |

## Root factorization

```text
data-version-citation
  := collection supplying the evidence
   x version or archived state cited
   x selection defining the records used
   x date of the recorded access
   x link between related releases
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Release and retrieval date | ways of locating data in time | Check whether the access date uniquely determines a preserved state before treating it as a version. |

## Dependencies and stopping boundary

A document revision describes textual change. Data citation must also identify the selected records behind a result. An exact reference still leaves the analysis to be verified.

## Selection procedure

**Worked example** · A table uses the eastern district in release four. The home page now offers release five with revised boundaries.

Cite release four and the district selection. A link to today's front page is insufficient.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Reproduction note | Resolve the release and rerun the stated selection against that preserved version. |

## Failure signs

A reader retrieves a later file from the same address and silently substitutes it for the cited version.

## Cross-references

- [Dataset documentation and documentation scope](dataset-documentation.md)
- [Documentary version and revision lineage](document-revision-lineage.md)
- [Provisional data and approval state](provisional-data.md)
- [Persistent identifiers and changing locations](persistent-identifier.md)

## Sources and provenance

- [DataCite, versioning](https://support.datacite.org/docs/versioning) · support.datacite.org
- [FORCE11, Joint Declaration of Data Citation Principles](https://force11.org/info/joint-declaration-of-data-citation-principles-final/) · force11.org
- [DataCite, best practices for DOI landing pages](https://support.datacite.org/docs/landing-pages) · support.datacite.org

The example is synthetic. The choice of distinctions and their application are editorial.
