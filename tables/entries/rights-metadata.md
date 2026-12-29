# Rights statements in collection metadata

Status: candidate anchor entry

## Orientation

A standardized rights statement communicates an institution's assessment in a form others can recognize. It can be linked by a stable identifier. A license can grant permissions. Keep the statement, the license and any item-specific explanation distinguishable.

**What does the record say about the rights status of the item?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `rights-subject` | Does the field describe the work, the digital copy or the metadata? | object described by the rights field |
| `status-vocabulary` | What does the selected term mean? | controlled term chosen for the assessment |
| `statement-identifier` | Does the value point to the intended statement? | reference to the standardized statement |
| `rights-explanation` | Where can the reader find further detail? | local evidence or qualification |
| `permission-link` | Is a license actually supplied? | reference to terms granting use |

## Root factorization

```text
rights-metadata
  := object described by the rights field
   x controlled term chosen for the assessment
   x reference to the standardized statement
   x local evidence or qualification
   x reference to terms granting use
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Status and grant | information about possible reuse | Read what the statement asserts before treating it as an act of permission. |

## Dependencies and stopping boundary

A metadata field names a place for data. This entry asks what kind of assertion belongs there. Its presence cannot guarantee the accuracy of an institution's assessment.

## Selection procedure

**Worked example** · An export labels a scan with a rights statement and separately licenses the catalog description.

Keep the catalog license attached to the description in the aggregate display.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Aggregation record | Test how rights information appears when the object leaves the local catalog. |

## Failure signs

A search portal displays the metadata license beside a scan as an invitation to reuse the image.

## Cross-references

- [Information, Data, Record, Schema, Signal, and Noise](information-data-signal-noise.md)
- [Lexicon Entry Publication](lexicon-entry-publication.md)
- [Deontic Obligation, Permission, Prohibition, Optionality, Waiver, and Exemption](deontic-obligation-permission-prohibition-optionality-waiver-exemption.md)
- [Copyright licenses and the uses they cover](copyright-license.md)

## Sources and provenance

- [Rights Statements - FAQ](https://rightsstatements.org/en/documentation/faq) · rightsstatements.org
- [Rights Statements - Usage Guidelines](https://rightsstatements.org/en/documentation/usage_guidelines.html) · rightsstatements.org

The example is synthetic. The choice of distinctions and their application are editorial.
