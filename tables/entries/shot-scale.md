# Shot scale and the size of a subject in frame

Status: candidate anchor entry

## Orientation

Shot scale describes how much of the frame a chosen subject occupies. A change in camera distance, lens, framing in postproduction or position of the subject can alter that proportion. The image alone may leave the cause open.

**Has the shot moved closer in scale or has the camera moved?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `shot-subject` | What supplies the scale reference? | person or object being compared |
| `frame-extent` | Which parts fit inside the image? | visible extent of the reference |
| `shot-size` | How large is the subject on screen? | occupancy under a stated convention |
| `scale-transition` | Does the framing tighten or widen? | direction of change at the cut |
| `reframing-source` | What evidence identifies a camera move? | production record for the change |

## Root factorization

```text
shot-scale
  := person or object being compared
   x visible extent of the reference
   x occupancy under a stated convention
   x direction of change at the cut
   x production record for the change
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Close view and camera advance | the subject grows in frame | Check for cropping, a new lens or subject motion. |

## Dependencies and stopping boundary

A viewpoint concerns where the observer looks from. Shot scale concerns relative size in the frame. A close view need not imply intimacy.

## Selection procedure

**Worked example** · A full figure gives way to a face that fills the frame. Both images come from the same recorded take at one instant.

Look for a crop or second camera before describing a physical approach.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Framing label | Separate the visible change from its possible causes. |

## Failure signs

A tighter insert is logged as a tracking move without production evidence.

## Cross-references

- [Visual composition and viewpoint](visual-viewpoint.md)
- [Image sequence and montage](image-montage.md)
- [Reproduction and facsimile](facsimile-reproduction.md)
- [Offscreen space and the unseen source](offscreen-space.md)

## Sources and provenance

- [Language of film, Pitzer College](https://pzacad.pitzer.edu/~mma/teaching/MS50/MS50_keyterms.html) · pzacad.pitzer.edu
- [Glossary of Film Terms, UWG](https://www.westga.edu/academics/university-college/writing/glossary_of_film_terms.php) · www.westga.edu

The example is synthetic. The choice of distinctions and their application are editorial.
