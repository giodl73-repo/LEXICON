# Relief printing and the inked ridge

Status: candidate anchor entry

## Orientation

In a relief print, ink on the high parts of a matrix reaches the sheet. An uncut ridge can print a black contour. A groove cut across that ridge can interrupt the contour, leaving a white nick.

**Which part of a carved block printed the dark line?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `relief-block` | Which face touched the sheet? | working face of the block |
| `printing-ridge` | Where does the dark line run on the block? | raised ink-bearing area |
| `relief-reserve` | Which gaps in the ink follow the cutting? | area cleared below the printing face |
| `block-transfer` | Does a reversed proof align with the block? | contact between block and sheet |
| `relief-pass` | Which color came from this pull? | impression from a specified inking |

## Root factorization

```text
relief-printing
  := working face of the block
   x raised ink-bearing area
   x area cleared below the printing face
   x contact between block and sheet
   x impression from a specified inking
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Carved line and printed line | a contour through the design | Locate the ink on the ridge or in the cut before naming the process. |

## Dependencies and stopping boundary

An edition groups impressions. A relief analysis explains a particular mark. A wood texture alone cannot identify the printing face.

## Selection procedure

**Worked example** · A black tree has white veins. On the block, narrow channels cross an inked silhouette.

Follow the channels across a reversed proof. The cutter removed what appears white between the black areas.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Block inventory | Connect a cut to the absence of ink on one pull. |

## Failure signs

A catalog calls every black stroke a furrow cut by the artist.

## Cross-references

- [Edition, impression, and multiple](edition-impression.md)
- [Artwork, Medium, Form, Composition, Style, and Genre](artwork-medium-form-composition-style-genre.md)
- [Originals and workshop production](workshop-production.md)
- [Intaglio and the ink in a recess](intaglio-mark.md)

## Sources and provenance

- [Woodcut - The Metropolitan Museum of Art](https://www.metmuseum.org/perspectives/materials-and-techniques-printmaking-woodcut) · www.metmuseum.org
- [The Printed Image in the West: Woodcut - The Metropolitan Museum of Art](https://www.metmuseum.org/essays/the-printed-image-in-the-west-woodcut) · www.metmuseum.org
- [Prints and their matrices, National Gallery of Art](https://www.nga.gov/topics/prints) · www.nga.gov

The example is synthetic. The choice of distinctions and their application are editorial.
