# Architectural elevations and facade alignment

Status: candidate anchor entry

## Orientation

An elevation looks squarely at a selected face using parallel projection. It lets a reader compare heights against a common datum. A recessed wall can appear alongside the near face without displaying the setback.

**Which openings can be compared on an elevation?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `elevation-face` | Which wall is the reference? | orientation of the principal plane |
| `elevation-datum` | What supplies the vertical origin? | shared reference level |
| `projected-opening` | Which edges define the opening? | projected sill and head |
| `facade-alignment` | Which edges share a level? | comparison of heights on the view |
| `hidden-setback` | What distance runs into the drawing? | depth suppressed by projection |

## Root factorization

```text
architectural-elevation
  := orientation of the principal plane
   x shared reference level
   x projected sill and head
   x comparison of heights on the view
   x depth suppressed by projection
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Elevation and photograph | a frontal view of a facade | Check for parallel projection before comparing projected dimensions. |

## Dependencies and stopping boundary

A viewpoint explains the observer's position. An elevation deliberately suppresses depth. Use a plan for a setback.

## Selection procedure

**Worked example** · Two window heads rest on one horizontal guide. A plan puts the second window in a recessed bay.

Record equal head levels without inferring a continuous wall face.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Facade photograph | Separate a level comparison from a depth comparison. |

## Failure signs

A recess is declared absent because both window heads line up.

## Cross-references

- [Drawing, model, and built realization](architectural-representation.md)
- [Visual composition and viewpoint](visual-viewpoint.md)
- [Typology and architectural precedent](architectural-typology.md)
- [Building sections and the cutting plane](building-section.md)

## Sources and provenance

- [Architectural drawings, plan, section and elevation, CUNY](https://openlab.citytech.cuny.edu/christo-arch1101-fall-2020/files/2020/09/Architectural-Drawings_Plan-Section-Elevation.pdf#page=14) · openlab.citytech.cuny.edu
- [Historic American Buildings Survey drawing guidelines](https://www.nps.gov/subjects/heritagedocumentation/upload/HABS-Guidelines-Measured-Drawings_508.pdf#page=18) · www.nps.gov
- [Louis Kahn buildings in the Historic American Buildings Survey](https://blogs.loc.gov/picturethis/2021/05/exploring-buildings-by-louis-i-kahn-in-the-historic-american-buildings-survey/?loclr=ealn) · blogs.loc.gov

The example is synthetic. The choice of distinctions and their application are editorial.
