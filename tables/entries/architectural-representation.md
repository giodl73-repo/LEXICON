# Drawing, model, and built realization

Status: candidate anchor entry

## Orientation

An architectural drawing projects selected relationships onto a plane. A model can embody spatial relationships or test a particular function. A built survey documents a realized state, which can differ from several approved design stages.

**Which design claims survive building?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `design-drawing` | What does this drawing specify or depict? | projection, scale and revision |
| `architectural-model` | Which relations is the model constructed to test? | represented features and omissions |
| `construction-detail` | How is one part intended to meet another? | junction and material specification |
| `as-built-survey` | What was recorded in the completed structure? | observed condition, date and method |
| `design-deviation` | What accounts for the difference between proposal and realization? | discrepancy and revision history |

## Root factorization

```text
architectural-representation
  := projection, scale and revision
   x represented features and omissions
   x junction and material specification
   x observed condition, date and method
   x discrepancy and revision history
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Depiction and specification | line on a drawing | Identify whether the line represents a design intention, a measured edge or a diagrammatic relation. |

## Dependencies and stopping boundary

Representation and verification supply general concepts. This inquiry identifies how architectural documents at different stages support claims about the built result.

## Selection procedure

**Worked example** · A competition model shows an open courtyard. A construction revision adds a covered passage. A later survey shows a second enclosure.

Order the representations by date and purpose before comparing the courtyard area. Keep later alterations separate from construction changes.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Drawing register | Identify which stage and projection support each claim about a building. |

## Failure signs

A competition rendering is treated as a survey of the completed building.

## Cross-references

- [Model, Representation, and Simulation](model-representation-simulation.md)
- [Requirement, Specification, Verification, and Validation](requirement-specification-verification-validation.md)

## Sources and provenance

- [MoMA, architectural drawing](https://production-gcp.moma.org/collection/terms/architectural-drawing) · production-gcp.moma.org
- [Getty, related visual documentation](https://www.getty.edu/publications/categories-description-works-art/categories/object-architecture-group/26/) · getty.edu

The example is synthetic. The comparison is an editorial application of the cited material.
