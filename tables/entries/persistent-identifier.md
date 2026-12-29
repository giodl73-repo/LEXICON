# Persistent identifiers and changing locations

Status: candidate anchor entry

## Orientation

A persistent identifier relies on a managed association between a name and the object it identifies. A resolver can direct readers to a maintained landing page as locations change. A withdrawn object may still be described on a page explaining its status.

**How can a reference keep identifying the same object when its location changes?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `identifier-assignment` | What entity received the identifier? | act linking a name to an object |
| `identifier-stewardship` | Who updates the record when a location changes? | responsibility for maintaining the association |
| `resolution-target` | Where does the reference lead now? | destination returned for the identifier |
| `landing-page-description` | Which details distinguish it from nearby objects? | information enabling recognition of the object |
| `withdrawal-notice` | What remains identifiable after withdrawal? | retained account of a removed object |

## Root factorization

```text
persistent-identifier
  := act linking a name to an object
   x responsibility for maintaining the association
   x destination returned for the identifier
   x information enabling recognition of the object
   x retained account of a removed object
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Persistence and availability | continued usefulness of a reference | Verify that the identifier still identifies the object and check access to its contents separately. |

## Dependencies and stopping boundary

An identifier names an entity. Persistence concerns stewardship across change. A current resolution is evidence of service at one point in time.

## Selection procedure

**Worked example** · A map moves from a departmental server to a repository. The identifier now resolves to the new catalog page with the same accession details.

The reference still identifies the map. Check whether the image itself can be retrieved separately.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Repository migration | Test the old reference after a move and compare the destination's description with the original object. |

## Failure signs

An identifier resolves successfully to the repository home page and the migration is marked complete.

## Cross-references

- [Identity, Namespace, Naming, Classification, and Versioning](identity-naming-classification-versioning.md)
- [Authority record and name disambiguation](name-authority-control.md)
- [Documentary version and revision lineage](document-revision-lineage.md)
- [Metadata crosswalks and loss of meaning](metadata-crosswalk.md)

## Sources and provenance

- [DataCite, best practices for tombstone pages](https://support.datacite.org/docs/tombstone-pages) · support.datacite.org
- [DataCite, best practices for DOI landing pages](https://support.datacite.org/docs/landing-pages) · support.datacite.org

The example is synthetic. The choice of distinctions and their application are editorial.
