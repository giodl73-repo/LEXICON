# Sugar sources and sinks in plants

Status: candidate anchor entry

## Orientation

A source exports assimilates and a sink imports them for use or storage. A plant part can change roles with development or season. A large stored reserve describes an amount, while net transport describes a direction.

**Which plant part supplied sugars during this interval?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `assimilate-production` | Which tissues contributed newly formed sugar? | sugars made available by photosynthesis |
| `phloem-transport` | What path links supplying and receiving tissues? | movement of sugars between plant parts |
| `source-organ` | Which organ supplied other parts of the plant? | net export over an interval |
| `sink-organ` | Which organ received assimilates? | net import for growth, use or storage |
| `source-sink-reversal` | When did a former store begin to supply growth? | change in transport role with stage |

## Root factorization

```text
plant-source-sink
  := sugars made available by photosynthesis
   x movement of sugars between plant parts
   x net export over an interval
   x net import for growth, use or storage
   x change in transport role with stage
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Sugar content and export | a sugar-rich organ | Check the direction of transport across its boundary during the specified interval. |

## Dependencies and stopping boundary

Stock and flow distinguish amount from transfer in general. Source and sink assign roles to particular organs during a particular stage.

## Selection procedure

**Worked example** · A storage root receives sugar in late summer. The following spring its reserves contribute to expanding shoots.

Label the root as a sink in the first interval and a source in the second.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Plant allocation diagram | Time-stamp each arrow and identify the organ it crosses. |

## Failure signs

The largest store is assumed to be the largest current exporter.

## Cross-references

- [Organism, Cell, Gene, Development, Metabolism, and Disease Mechanism](organism-cell-gene-development-metabolism-disease-mechanism.md)
- [Stock, Flow, Accumulation, Balance, and Conservation](stock-flow-balance.md)
- [Growing degree days and crop development](thermal-time.md)

## Sources and provenance

- [Transport of Water and Solutes in Plants - Biology 2e — OpenStax](https://openstax.org/books/biology-2e/pages/30-5-transport-of-water-and-solutes-in-plants) · openstax.org
- [University of Florida Extension, sources and sinks in plant sugar transport](https://blogs.ifas.ufl.edu/desotoco/2026/07/27/brix-basics-where-plant-sugars-come-from-and-why-they-matter/) · blogs.ifas.ufl.edu

The example is synthetic. The choice of distinctions and their application are editorial.
