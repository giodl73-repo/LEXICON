# Building sections and the cutting plane

Status: candidate anchor entry

## Orientation

A section represents a building as if sliced along a stated plane. Cut material can appear alongside visible surfaces farther away. The line on a plan tells a reader which elements intersect the cut.

**Does the section cut the stair or merely show it beyond the cut?**

## Sense table

| Sense | Governing question | Role |
|---|---|---|
| `section-trace` | Where does the slice pass on plan? | position of the cutting plane |
| `section-direction` | Which way does the observer look? | direction beyond the cut |
| `section-intersection` | What does the plane pass through? | matter represented in cut |
| `beyond-cut` | Which visible surfaces lie farther back? | features in projection beyond the plane |
| `section-offset` | Does the trace turn along its length? | displacement of part of a cut |

## Root factorization

```text
building-section
  := position of the cutting plane
   x direction beyond the cut
   x matter represented in cut
   x features in projection beyond the plane
   x displacement of part of a cut
```

## Decisive distinctions

| Pair | Shared feature | Decisive distinction |
|---|---|---|
| Section and interior elevation | a view of the inside | Find the slice and read the convention for cut edges. |

## Dependencies and stopping boundary

A design drawing can propose a stair. A section fixes its relationship to a particular slice. A shifted cut can combine features at different depths.

## Selection procedure

**Worked example** · The thick cut passes through the balcony and a thin stair appears behind it.

Use the plan trace to locate the stair before measuring a gap between its flight and the balcony.

## Reference Delta

| Reference form | Lexicon contribution |
|---|---|
| Drawing register | Ask which apparent neighbors share the cut. |

## Failure signs

A line visible in section is treated as a physical intersection.

## Cross-references

- [Drawing, model, and built realization](architectural-representation.md)
- [Typology and architectural precedent](architectural-typology.md)
- [Daylight distribution and visual comfort](architectural-daylighting.md)
- [Architectural elevations and facade alignment](architectural-elevation.md)

## Sources and provenance

- [Historic American Buildings Survey drawing guidelines](https://www.nps.gov/subjects/heritagedocumentation/upload/HABS-Guidelines-Measured-Drawings_508.pdf#page=11) · www.nps.gov
- [Section drawing - Designing Buildings](https://www.designingbuildings.co.uk/wiki/Section_drawing) · www.designingbuildings.co.uk
- [Architectural drawings, plan, section and elevation, CUNY](https://openlab.citytech.cuny.edu/christo-arch1101-fall-2020/files/2020/09/Architectural-Drawings_Plan-Section-Elevation.pdf#page=14) · openlab.citytech.cuny.edu

The example is synthetic. The choice of distinctions and their application are editorial.
