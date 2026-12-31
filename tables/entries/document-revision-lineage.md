# Documentary version and revision lineage

Status: candidate anchor entry

## Orientation

A citation may point to a continuing document, a particular revision, or a copy distributed in another format. Reconstructing a passage requires the state of the text and the derivation path between states.

**Which text state does a citation identify?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `document-edition` | Which version has been issued as one publication? | editorially identified issue |
| `textual-revision` | Which text was changed and from what prior state? | substantive change and parent |
| `document-rendition` | Which encoding presents the same asserted content? | representation and format |
| `revision-branch` | Did two updates start from the same earlier draft? | line of descent |
| `version-citation` | Which state and position make the quotation recoverable? | version identifier and locator |

## Root factorization

```text
document-revision-lineage
  := editorially identified issue
   x substantive change and parent
   x representation and format
   x line of descent
   x version identifier and locator
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Revision and rendition | separate files | Compare the wording at the cited passage after accounting for layout. |

## Dependencies and stopping boundary

General version identity covers the naming scheme. This entry resolves a statement to a particular documentary state and distinguishes a content change from a new encoding.

## Selection procedure

**Worked example** · A report's HTML and PDF files have different page breaks. An update changes a table heading from projected to observed. Only the latter changes the claim being cited.

Resolve the version identifier and compare the heading in the two copies. A retrieval date alone may leave an overwritten state inaccessible.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Bibliographic citation | Tie the quoted wording to a revision and follow its parentage. |

## Failure signs

A page number migrates to a reflowed edition without a passage check.

## Cross-references

- [Identity, Namespace, Naming, Classification, and Versioning](identity-naming-classification-versioning.md)
- [Lexicon Entry Publication](lexicon-entry-publication.md)

## Sources and provenance

- [PROV-O: The PROV Ontology](https://www.w3.org/TR/prov-o/) · w3.org
- [Versioning](https://support.datacite.org/docs/versioning) · support.datacite.org

The example is synthetic. The comparison is an editorial application of the cited material.
