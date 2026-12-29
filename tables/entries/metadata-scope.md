# Metadata assertion and description granularity

Status: candidate anchor entry

## Orientation

A descriptive assertion has a subject. The language of a collection, the language of one letter and the language of its catalog note can differ. A property attached to one level needs a reason to travel to another.

**At what level does a description hold?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `description-target` | What is the statement about? | resource identifier and level |
| `metadata-property` | Which characteristic is being described? | relationship being asserted |
| `metadata-value` | What value does the statement carry? | literal or referenced entity |
| `description-inheritance` | Which children can receive the parent's value? | propagation rule and exceptions |
| `metadata-provenance` | Who made the assertion on what basis? | describer and evidence |

## Root factorization

```text
metadata-scope
  := resource identifier and level
   x relationship being asserted
   x literal or referenced entity
   x propagation rule and exceptions
   x describer and evidence
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Collection property and item property | shared catalog hierarchy | Ask whether a single exception would invalidate the higher-level statement. |

## Dependencies and stopping boundary

Collection identity decides membership. This entry concerns the subject, scope and inheritance of a statement about that collection or its parts.

## Selection procedure

**Worked example** · A box described as correspondence in French contains a Spanish enclosure. A French finding aid describes both.

Separate the descriptive language from each item's content language and test the default against the enclosure.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Collection description | Identify the subject of each assertion before propagating values. |

## Failure signs

The language of a description silently becomes the language of every item.

## Cross-references

- [Collection Identity, Membership, Arrangement, and Completeness](collection-identity-membership-arrangement-completeness.md)
- [Information, Data, Record, Schema, Signal, and Noise](information-data-signal-noise.md)

## Sources and provenance

- [DCMI: Dublin Core™ Collection Description Application Profile](https://www.dublincore.org/specifications/dublin-core/collection-description/collection-application-profile/2003-05-29/) · dublincore.org
- [DCMI: DCMI Metadata Terms](https://www.dublincore.org/documents/2010/10/11/dcmi-terms/index.shtml/) · dublincore.org

The example is synthetic. The comparison is an editorial application of the cited material.
