# Contact sheets and frame selection

Status: candidate anchor entry

## Orientation

A contact sheet places negatives against printing paper to make small positive images. It can preserve neighboring attempts and selection marks. A sheet made from assembled strips can leave gaps in the sequence.

**Which exposures were available when a photograph was chosen?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `contact-generation` | Which negatives met the paper? | strips used for this contact print |
| `frame-run` | Which numbers follow one another? | order of exposed frames |
| `contact-omission` | Is a missing frame outside the chosen strips? | gap in the printed sequence |
| `selection-mark` | Who circled or struck through a frame? | attribution of an editorial mark |
| `chosen-enlargement` | Which frame became the final print? | link from a small image to an enlargement |

## Root factorization

```text
contact-sheet
  := strips used for this contact print
   x order of exposed frames
   x gap in the printed sequence
   x attribution of an editorial mark
   x link from a small image to an enlargement
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Exposure sequence and selection sequence | several related images | Compare edge numbers with marks made during editing. |

## Dependencies and stopping boundary

A collection can preserve every surviving sheet and still lack a strip. A circle alone cannot identify the person who chose the image.

## Selection procedure

**Worked example** · A sheet ends with frame 18. The next strip begins at 24.

Record the five missing positions before treating the jump in action as a break during shooting.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Reproduction of one photograph | Recover choices among neighboring exposures. |

## Failure signs

The order of pasted strips becomes a timeline without checking the frame edges.

## Cross-references

- [Edition, impression, and multiple](edition-impression.md)
- [Collection Identity, Membership, Arrangement, and Completeness](collection-identity-membership-arrangement-completeness.md)
- [Image sequence and montage](image-montage.md)
- [Photographic cropping and the source frame](photographic-crop.md)

## Sources and provenance

- [Magnum Contact Sheets, International Center of Photography](https://www.icp.org/exhibitions/magnum-contact-sheets) · www.icp.org
- [Materials: Glossary, Object:Photo, MoMA](https://www.moma.org/interactives/objectphoto/materials/glossary.html) · www.moma.org

The example is synthetic. The choice of distinctions and their application are editorial.
