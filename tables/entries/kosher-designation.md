# Kosher designations and the evidence behind a mark

Status: candidate anchor entry

## Orientation

Kosher certification marks have meanings defined by their issuers. In the Orthodox Union's explanations a dairy designation can raise a question about ingredients or about equipment. A reader needs the exact symbol and current product information to distinguish the possibilities.

**Does a dairy designation identify a particular ingredient?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `mark-issuer` | Who defines the symbol? | named certifying body |
| `mark-category` | What does this mark classify? | scope of the issuer's designation |
| `product-match` | Does the document cover this item? | product and version named |
| `equipment-basis` | Could the process explain the label? | role of equipment in classification |
| `ingredient-evidence` | What identifies a specific ingredient? | independent statement of composition |

## Root factorization

```text
kosher-designation
  := named certifying body
   x scope of the issuer's designation
   x product and version named
   x role of equipment in classification
   x independent statement of composition
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Religious designation and ingredient declaration | a package carries both | Check the issuer's explanation before attributing a substance to a product. |

## Dependencies and stopping boundary

A religious category and an ingredient disclosure answer different questions. The mark alone cannot determine allergen safety, dietary suitability or an individual's practice.

## Selection procedure

**Worked example** · An archive card records a dairy designation and a separate note about production equipment. The recipe is missing.

Catalog the mark and the note separately. Neither identifies a particular amount of an ingredient.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Packaging label | Preserve the issuer's scope when interpreting a code. |

## Failure signs

A religious symbol is expanded into a complete list of ingredients.

## Cross-references

- [Religious fasting and abstention](fasting-abstention.md)
- [Identity, Namespace, Naming, Classification, and Versioning](identity-naming-classification-versioning.md)
- [Metadata assertion and description granularity](metadata-scope.md)
- [Ritual purity and moral judgment](ritual-purity.md)

## Sources and provenance

- [Glossary of certification terms, OU Kosher](https://oukosher.org/kosher-overview/kosher-certification-terms/) · oukosher.org
- [Symbols explained, OU Kosher](https://oukosher.org/blog/industrial-kosher/all-ou-symbols-explained/) · oukosher.org
- [Dairy designation and equipment, OU Kosher](https://oukosher.org/blog/consumer-kosher/why-would-a-non-dairy-product-have-a-d-for-dairy-kosher-certification-can-it-be-eaten-with-meat/) · oukosher.org

The example is synthetic. The choice of distinctions and their application are editorial.
