# Online publication, issue dates and metadata deposits

Status: candidate anchor entry

## Orientation

Separate the first online publication, the issue or print date and the deposit of metadata. Each can refer to a different event. For a review cutoff specify which event qualifies, keep the others and verify the version involved. An indexing date can lag behind publication.

**Why do databases give the same paper different publication years?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `online-publication` | When did the designated online article appear? | public online event |
| `issue-assignment` | Which dated issue contains the article? | issue chronology |
| `metadata-deposit` | When did the registry receive the metadata? | record processing time |
| `date-granularity` | Is a day, month or only a year known? | precision of the date |
| `review-date-rule` | Which event governs inclusion in this review? | declared cutoff convention |

## Root factorization

```text
publication-date
  := public online event
   x issue chronology
   x record processing time
   x precision of the date
   x declared cutoff convention
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Publication and registration | a date attached to an article | Read the field definition before comparing timestamps or sorting by year. |

## Dependencies and stopping boundary

A deposit records a metadata event. Establishing priority of an idea can also require reading a preprint or earlier correspondence.

## Selection procedure

**Worked example** · A journal posts the article online in December, assigns it to a January issue and deposits metadata in February.

For a cutoff based on online publication, use December. Retain January for the issue citation. Record February as a registry event.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Catalog date field | Explain how two different years can both be accurate. |

## Failure signs

A review excludes a December article solely because a database indexed it in February.

## Cross-references

- [Event time, record time and time-zone offset](timestamp-semantics.md)
- [Issue numbering and calendar designations](serial-enumeration.md)
- [Data citation, versions and subsets](data-version-citation.md)
- [Preprints, accepted manuscripts and versions of record](article-version.md)

## Sources and provenance

- [Crossref, date filters](https://www.crossref.org/documentation/retrieve-metadata/rest-api/rest-api-filters/) · www.crossref.org
- [Crossref, online and issue dates](https://community.crossref.org/t/this-publication-date-doesnt-match-the-date-online/5772) · community.crossref.org

The worked exercise is illustrative. The distinctions and their application are editorial. Sources support the subject matter. They do not report the results of the Atlas cases.
