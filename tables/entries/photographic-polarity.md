# Photographic polarity and tonal reversal

Status: candidate anchor entry

## Orientation

A tonal negative reverses the lightness order of corresponding areas. A scan can reproduce that order or invert it for viewing. The polarity of the stored object and the presentation of a digital copy need separate labels.

**Are light and dark reversed on the object or only in its scan?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `polarity-carrier` | Which object bears the tones? | physical or digital image under examination |
| `tonal-anchor` | What supplies a known light and dark pair? | reference patches in the scene |
| `tone-order` | Which patch appears denser? | relative order across the pair |
| `digital-inversion` | Did a viewing operation reverse the tones? | transformation in the display chain |
| `polarity-claim` | Which version does the label describe? | scope of the positive or negative designation |

## Root factorization

```text
photographic-polarity
  := physical or digital image under examination
   x reference patches in the scene
   x relative order across the pair
   x transformation in the display chain
   x scope of the positive or negative designation
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Negative and dark print | dark areas dominate | Test whether the relative order of known tones has reversed. |

## Dependencies and stopping boundary

Surrogate fidelity depends on intended use. A positive viewing copy can be useful even when a study of the film needs its native polarity.

## Selection procedure

**Worked example** · In a film scan a white card looks darker than a black coat. A viewer swaps their order.

Name the first version negative relative to the scene and the second positive. Keep both labels attached to their versions.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| File thumbnail | Test the polarity of the carrier independently of the viewer. |

## Failure signs

A dark digital preview is identified as a negative from average brightness.

## Cross-references

- [Access copy and preservation surrogate](preservation-surrogate.md)
- [Reproduction and facsimile](facsimile-reproduction.md)
- [Artwork, Medium, Form, Composition, Style, and Genre](artwork-medium-form-composition-style-genre.md)
- [Photographic cropping and the source frame](photographic-crop.md)

## Sources and provenance

- [Photographic negatives, University of Illinois PSAP](https://psap.library.illinois.edu/collection-id-guide/negative) · psap.library.illinois.edu
- [Materials: Glossary, Object:Photo, MoMA](https://www.moma.org/interactives/objectphoto/materials/glossary.html) · www.moma.org

The example is synthetic. The choice of distinctions and their application are editorial.
