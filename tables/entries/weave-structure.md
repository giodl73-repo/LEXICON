# Weave structure and the paths of threads

Status: candidate anchor entry

## Orientation

Weaving interlaces sets of threads. Tracing a yarn across crossing points can reveal a change of structure even when color stays constant. A change of color alone can leave the interlacement unchanged.

**Is the stripe built into the weave?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `warp-system` | Which threads run along the loom? | lengthwise thread system |
| `weft-path` | Where does a picking thread cross the warp? | path through the working width |
| `interlacement` | Which system passes over at each crossing? | order of yarns at intersections |
| `weave-repeat` | When does the crossing order recur? | smallest repeating structural unit |
| `woven-pattern` | How does the motif enter the ground? | structural or color change during weaving |

## Root factorization

```text
weave-structure
  := lengthwise thread system
   x path through the working width
   x order of yarns at intersections
   x smallest repeating structural unit
   x structural or color change during weaving
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Weave repeat and color repeat | a recurring stripe | Map crossings independently of yarn colors. |

## Dependencies and stopping boundary

Pattern identifies recurrence. Weave analysis asks what the yarns actually do. A visible float can hide several crossings.

## Selection procedure

**Worked example** · A red band repeats every sixth pick. Every pick alternates over and under the same way as its neighbors, with successive rows offset.

Record a six-pick color repeat and a two-pick structural repeat.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Swatch card | Keep two repeat lengths on the same cloth. |

## Failure signs

A new yarn color is counted as a new interlacement.

## Cross-references

- [Material, Object, Artifact, Tool, and Manufacturing Process](material-object-artifact-tool-manufacturing-process.md)
- [Pattern, Regularity, Motif, Template, and Pattern Formation](pattern-regularity-motif-template-pattern-formation.md)
- [Artwork, Medium, Form, Composition, Style, and Genre](artwork-medium-form-composition-style-genre.md)
- [Embroidery and the textile ground](embroidery-ground.md)

## Sources and provenance

- [Making a Tapestry, The Met](https://www.metmuseum.org/perspectives/making-a-tapestry) · www.metmuseum.org
- [Medieval and Renaissance tapestry, The Met](https://www.metmuseum.org/essays/how-medieval-and-renaissance-tapestries-were-made) · www.metmuseum.org
- [Weaving Techniques, The Met](https://www.metmuseum.org/exhibitions/listings/2017/portable-storage/weaving-techniques) · www.metmuseum.org

The example is synthetic. The choice of distinctions and their application are editorial.
